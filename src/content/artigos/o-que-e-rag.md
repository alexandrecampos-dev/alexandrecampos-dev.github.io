---
titulo: "Quer que a IA responda com base nos documentos da empresa? Isso tem nome: RAG"
resumo: "O que é RAG em três etapas, por que a busca é por significado e não por palavra, por que a resposta precisa citar a fonte e o que perguntar a quem quer te vender um."
publicado: 2026-12-12
tags: ["RAG", "IA para empresas", "Busca semântica", ".NET"]
rascunho: true
---

Quase toda empresa que me procura querendo IA está descrevendo um RAG sem saber o nome.

A frase costuma ser essa: "queria que a IA respondesse com base nos nossos documentos". Contratos, normas
internas, manuais, laudos, a base de conhecimento do suporte. Não é treinar um modelo próprio, não é comprar
GPU e quase nunca é *fine-tuning*. É RAG (do inglês *Retrieval-Augmented Generation*, geração apoiada em
busca), e o conceito cabe em três etapas.

## As três etapas

**1. Indexação.** Os documentos são quebrados em trechos e cada trecho vira um vetor, uma lista de números que
representa o significado do texto. Esses vetores vão para um banco. Isso acontece uma vez por documento e de
novo quando ele muda.

**2. Busca.** Quando alguém pergunta, a pergunta também vira vetor, e o banco devolve os trechos com
significado mais parecido. Não é busca por palavra: "posso parcelar a multa?" encontra o trecho que fala em
"pagamento em prestações da penalidade", mesmo sem nenhuma palavra em comum.

**3. Geração.** O modelo de linguagem recebe a pergunta junto com os trechos encontrados e escreve a resposta
**usando só aquilo**. É essa amarração que faz a diferença entre uma IA que inventa e uma que responde com o
que está no documento.

## A parte que interessa ao jurídico: a fonte

Como cada trecho vai identificado (documento, página, seção), a resposta pode e deve citar de onde veio.

Isso muda a conversa dentro da empresa. Uma resposta com fonte pode ser conferida em segundos. Uma resposta sem
fonte precisa ser aceita na confiança, e IA que responde sem mostrar de onde tirou não passa em auditoria.

Na prática, eu sempre exijo duas regras:

- **sem trecho relevante, sem resposta.** Se a busca não achou nada parecido o suficiente, o sistema diz que
  não encontrou, em vez de deixar o modelo completar com o que "sabe";
- **toda afirmação com citação.** A resposta traz a referência do trecho que a sustenta.

## O que quase ninguém explica: a busca decide tudo

Quando um RAG responde mal, o culpado costuma ser a busca, não o modelo. Se o trecho certo não chega ao modelo,
nenhum modelo caro conserta.

Três decisões pesam mais do que a escolha do LLM:

- **como quebrar o texto.** Trecho grande demais mistura assuntos; pequeno demais perde o contexto. Contrato
  e norma têm estrutura (cláusula, artigo, item) e a quebra deve respeitar essa estrutura;
- **busca híbrida.** Combinar busca por significado com busca por palavra exata acerta mais em texto com
  códigos, nomes próprios e números de artigo, que a busca semântica pura trata mal;
- **medir.** Um conjunto de perguntas reais com o trecho que deveria ser encontrado mostra, em número, se a
  busca melhorou ou piorou a cada ajuste.

## O que perguntar a quem quer te vender um RAG

1. **A resposta cita a fonte?** Se não cita, não dá para conferir.
2. **O que acontece quando a resposta não está nos documentos?** O certo é dizer "não encontrei".
3. **Quem pode ver o quê?** Se um usuário não tem acesso a um documento, a IA também não pode usar esse
   documento para responder a ele.
4. **Como vocês medem a qualidade?** "Testamos bastante" não é resposta. Peça o conjunto de perguntas e o
   resultado.
5. **Onde ficam os dados e por quanto tempo as conversas são guardadas?** É a pergunta da LGPD.
6. **Quanto custa por pergunta, e o que faz esse custo subir?** Volume de texto enviado ao modelo é o que mais
   pesa.

## Para quem decide

RAG é a forma mais barata e mais segura de pôr IA para trabalhar com o conhecimento que a empresa já tem. O
investimento vai menos para o modelo e mais para organizar os documentos, desenhar a busca e medir a qualidade.

Deixei um pipeline RAG completo em .NET aberto no GitHub, com pgvector, respostas com fonte citada e troca de
provedor de modelo por configuração:
[dotnet-rag-documents](https://github.com/alexandrecampos-dev/dotnet-rag-documents).

Se a sua empresa quer uma IA que responda com base nos próprios documentos, eu desenho e construo isso.
Veja como funciona para [empresas](/ia-para-empresas/) e para [times de tecnologia](/engenharia-de-ia/).
