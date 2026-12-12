---
titulo: "Servidor MCP não é wrapper da sua API: 4 decisões de projeto"
resumo: "MCP virou padrão, e o erro agora é gerar uma ferramenta por endpoint. As quatro decisões que separam um servidor MCP bom de um que só gasta token: intenção, descrição, autorização e resposta enxuta."
publicado: 2026-12-12
tags: ["MCP", "Agentes de IA", ".NET", "Arquitetura"]
rascunho: true
---

MCP já virou padrão. O erro agora é outro: transformar cada endpoint da sua API numa ferramenta.

O *Model Context Protocol* é a forma comum de conectar um agente de IA aos seus sistemas: o servidor MCP
expõe ferramentas, e qualquer cliente compatível (Claude, ChatGPT, Copilot e agentes próprios) consegue
usá-las. Conectar deixou de ser o problema. O que separa um servidor bom de um que só gasta token é o desenho
do que o agente enxerga.

## O caminho mais comum, e por que ele custa caro

O caminho mais rápido é gerar uma ferramenta por endpoint, a partir da especificação da API. Oitenta
endpoints, oitenta ferramentas.

O problema: o agente recebe a lista inteira, com nome, descrição e parâmetros de cada uma, em toda conversa.
Paga por ela em contexto, a cada mensagem, e escolhe pior, porque precisa adivinhar qual das oitenta resolve e
em que ordem encadear as chamadas.

## Quatro decisões que eu tomo ao desenhar um servidor MCP

**1. Ferramenta por intenção, não por endpoint.** "Consultar situação do pedido" no lugar de três chamadas
encadeadas (buscar cliente, listar pedidos, obter status) que o modelo teria de adivinhar. A orquestração que
é sempre igual fica no código do servidor, onde ela é testada, e não no raciocínio do modelo, onde ela varia.

**2. A descrição é prompt.** É o texto que o modelo lê para decidir se usa a ferramenta e como preencher os
parâmetros. Descrição vaga vira chamada errada. Boa descrição diz quando usar, quando **não** usar e o formato
de cada parâmetro, com exemplo.

```csharp
[McpServerTool, Description(
    "Consulta a situação de um pedido do cliente desta conversa. " +
    "Use quando o cliente perguntar sobre entrega, atraso ou status. " +
    "Não use para pedidos de outros clientes. numeroPedido: só dígitos, ex.: 104552.")]
public async Task<SituacaoPedido?> ConsultarSituacaoDoPedido(string numeroPedido) { /* ... */ }
```

**3. Autorização no servidor.** A identidade vem do usuário autenticado (no MCP remoto, pelo token OAuth da
conexão), nunca do que o modelo mandou no parâmetro. Se o modelo pode escrever "clienteId", um documento
malicioso pode convencê-lo a escrever o de outra pessoa.

**4. Resposta enxuta.** Devolver o JSON inteiro do banco enche o contexto e piora a próxima decisão. A
ferramenta devolve o que responde à intenção: a situação, a data prevista, o motivo do atraso. Se o agente
precisar de mais, existe outra ferramenta para isso.

## Um teste simples para o seu servidor

Conte as ferramentas que o agente recebe. Se passa de 15 ou 20 num mesmo contexto, há grande chance de serem
endpoints disfarçados. Depois rode as perguntas reais dos usuários e veja quantas chamadas o agente faz para
responder cada uma. Muita chamada encadeada costuma ser uma intenção que ainda não virou ferramenta.

## Para quem decide

Custo e segurança de um agente dependem menos do modelo e mais das ferramentas que você entrega para ele.
Um servidor MCP bem desenhado gasta menos token, erra menos e expõe menos dados.

Deixei um servidor MCP em .NET aberto no GitHub, expondo um domínio como ferramentas tipadas:
[dotnet-mcp-library](https://github.com/alexandrecampos-dev/dotnet-mcp-library). Se o seu produto vai ganhar
um servidor MCP, eu desenho e construo isso na [engenharia de IA](/engenharia-de-ia/).
