---
titulo: "Timeout em chamada de LLM: por que tirar o modelo da requisição HTTP"
resumo: "Por que a chamada ao modelo precisa sair da requisição: o corte de cerca de 100 segundos na borda, o clique duplo que cobra em dobro e as três decisões que resolvem (fila de jobs, idempotência e checkpoint)."
publicado: 2026-12-12
tags: ["IA em produção", "Arquitetura", "PostgreSQL", "Custo de LLM"]
rascunho: true
---

Seu LLM não cabe numa requisição HTTP. E o problema aparece na fatura antes de aparecer no log.

Na demo, a chamada leva 4 segundos. Em produção, com documento grande, imagem ou provedor lento naquela hora,
passa de um minuto. Aí entra um limite que ninguém desenhou: o proxy ou a CDN na frente da API corta a
conexão. Na Cloudflare, por padrão, isso acontece em cerca de 100 segundos, e o usuário recebe um erro 524.

## O pior vem depois do erro

O backend nem percebe que a conexão foi cortada. Ele continua, termina a geração e paga os tokens. Do outro
lado, o usuário viu erro e clicou de novo.

Resultado: você pagou duas vezes e entregou zero. E o log do backend mostra duas chamadas bem-sucedidas, então
ninguém investiga.

Por isso, em sistema com LLM, a chamada ao modelo sai da requisição. Três decisões resolvem.

## 1. Fila de jobs

A requisição não chama o modelo. Ela registra o pedido, devolve um identificador na hora e termina. Um worker
pega o pedido, chama o modelo e grava o resultado. A tela acompanha o status, por consulta periódica ou por
eventos do servidor.

Não precisa de broker novo. Uma tabela no PostgreSQL já serve de fila, com uma instrução que deixa vários
workers trabalhando sem pegar o mesmo job:

```sql
-- Cada worker pega o próximo job livre; os travados por outro worker são pulados.
UPDATE ia_jobs
   SET status = 'processando', iniciado_em = now(), tentativas = tentativas + 1
 WHERE id = (
   SELECT id FROM ia_jobs
    WHERE status = 'pendente'
    ORDER BY criado_em
    FOR UPDATE SKIP LOCKED
    LIMIT 1)
RETURNING id, payload;
```

Ganho de negócio: a tela nunca mais trava esperando o modelo, e um provedor lento vira um aviso de "ainda
processando", não um erro.

## 2. Idempotência

Dois cliques ou um retry automático não podem gerar dois jobs. A forma simples é uma chave de idempotência:
o pedido carrega um identificador (gerado pela tela ou derivado do conteúdo) e a tabela tem um índice único
nele. O segundo pedido igual devolve o job que já existe, em vez de criar outro.

```sql
CREATE UNIQUE INDEX ux_ia_jobs_chave ON ia_jobs (chave_idempotencia);
```

Ganho de negócio: o clique nervoso do usuário deixa de custar token.

## 3. Checkpoint

Trabalho longo, como analisar um documento de 200 páginas ou um lote de imagens, vai em etapas salvas. Cada
etapa concluída fica gravada. Se o worker cai no meio, por deploy, falta de memória ou queda do provedor,
o job retoma da última etapa concluída, em vez de pagar tudo de novo.

Junto com isso vêm duas regras de operação:

- **job preso volta para a fila.** Se está "processando" há tempo demais, o worker provavelmente morreu;
- **tentativas têm teto.** Depois de N falhas, o job vai para um estado de erro visível, com o motivo,
  e não fica tentando para sempre na sua fatura.

## Para quem decide

A pergunta não é se o modelo é rápido. É o que acontece com o usuário, e com a fatura, no dia em que ele não
for.

Tirar o LLM da requisição é uma mudança de arquitetura pequena quando feita cedo e cara quando feita depois do
primeiro incidente. Se a IA do seu produto ainda roda dentro da requisição, esse é um bom primeiro item para o
[diagnóstico de IA](/engenharia-de-ia/).
