---
titulo: "Chatbot responde. Agente executa. E isso muda o risco do projeto inteiro"
resumo: "A diferença entre chatbot e agente de IA, por que o agente pede outra arquitetura e as regras de permissão e auditoria que eu sigo antes de dar autonomia a um agente."
publicado: 2026-12-12
tags: ["Agentes de IA", "Segurança", "Governança de IA", "Arquitetura"]
rascunho: true
---

Chatbot responde. Agente executa. Parece detalhe de nome, mas muda o risco do projeto inteiro.

## A diferença em uma frase

**Chatbot** é pergunta e resposta. Se ele erra, o pior que acontece é um texto ruim na tela, e alguém lê
antes de usar.

**Agente** é um modelo dentro de um laço. Recebe um objetivo, escolhe uma ferramenta, executa, olha o
resultado e decide o próximo passo. Consulta o banco, abre chamado, altera arquivo, manda e-mail. Sem ninguém
lendo cada passo.

Uso agentes todo dia no meu fluxo de desenvolvimento, e a pergunta muda. Deixa de ser "o modelo é bom?" e vira
"o que ele consegue fazer quando errar?".

## O problema que aparece primeiro: acesso demais

O caminho mais rápido para um agente funcionar é sempre o mesmo: uma conta de serviço que pode tudo e um clique
em "não perguntar de novo".

Funciona na demo. Em produção, vira o usuário administrador compartilhado que a segurança passou anos tentando
eliminar. Seu agente provavelmente tem mais acesso do que qualquer pessoa que você contratou este ano, e
ninguém aprovou.

## As regras que sigo antes de dar autonomia

**1. Escopo mínimo.** Se a tarefa é ler pedido, o agente não recebe permissão para cancelar pedido. Cada
ferramenta faz uma coisa, e o agente só enxerga as ferramentas da tarefa dele.

**2. Age em nome de alguém.** A identidade vem do usuário autenticado, com as permissões dele, nunca de uma
conta que enxerga tudo. E nunca de um parâmetro que o próprio modelo preenche: se o modelo pode escrever o
identificador do cliente, um texto malicioso pode convencê-lo a escrever outro.

**3. Ler é livre; o irreversível passa por gente.** Consultar não pede confirmação. Apagar, pagar, enviar ou
publicar pede, e a confirmação mostra exatamente o que vai acontecer.

**4. Credencial do tamanho da tarefa.** Se o trabalho é ler, a chave é só de leitura. Segredo não entra no
prompt nem no arquivo de instruções do agente.

**5. Teto de iterações.** Agente sem limite, quando se confunde, tenta de novo e de novo, e você descobre na
fatura do mês. Limite de passos, de tempo e de custo por tarefa.

**6. Auditoria que grava a falha.** Cada chamada de ferramenta fica registrada: quem pediu, o que o agente
tentou e o que aconteceu. Inclusive a tentativa negada. No rascunho do meu servidor MCP, o log só registrava
chamada bem-sucedida; a negada, que é a que interessa numa investigação, sumia.

## Como isso fica no código

A regra que importa não pode morar no prompt. "Nunca altere pedidos de outro cliente", escrito no prompt, é um
pedido ao modelo. A mesma regra no código é uma garantia:

```csharp
// A ferramenta só existe para o pedido do cliente da sessão. O modelo escolhe QUANDO chamar,
// mas não escolhe DE QUEM é o pedido.
[Description("Consulta a situação de um pedido do cliente desta conversa.")]
public async Task<SituacaoPedido?> ConsultarPedido(string numeroPedido)
{
    var pedido = await _pedidos.ObterAsync(numeroPedido);
    if (pedido is null || pedido.ClienteId != _sessao.ClienteId)
    {
        _auditoria.Negado(_sessao, nameof(ConsultarPedido), numeroPedido);
        return null;
    }
    return pedido.Situacao;
}
```

## Para quem decide

O ganho do agente vem da autonomia, e o risco também. O trabalho de arquitetura é escolher onde fica a
fronteira. Numa auditoria, a pergunta não é o que o agente fez. É o que ele poderia ter feito.

Se a sua empresa vai dar a um agente acesso a sistemas de verdade, vale desenhar essas regras antes do primeiro
incidente. É o tipo de arquitetura que eu faço na [engenharia de IA](/engenharia-de-ia/).
