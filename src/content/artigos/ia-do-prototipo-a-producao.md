---
titulo: "O protótipo de IA impressionou na demo. Por que ninguém confia nele em produção?"
resumo: "Quatro coisas que ficam para depois quando um time leva IA para o produto (avaliação, custo, regras no código e provedor trocável) e como resolver cada uma em .NET."
publicado: 2026-12-12
tags: ["IA em produção", ".NET", "Avaliação de LLM", "Custo de LLM", "Guardrails"]
---

O protótipo de IA impressionou na demo. Três semanas depois em produção, ninguém confia nele.

Já vi esse filme algumas vezes. Quase nunca o problema é o modelo. São quatro coisas que ficaram para depois,
e nenhuma delas é sofisticada: é engenharia de software aplicada à IA, do jeito que o time já faz com o resto
do sistema.

## 1. Ninguém mede se a resposta está boa

"Parece bom" não é métrica. Enquanto a qualidade for percebida e não medida, toda mudança de prompt ou de
modelo é um palpite, e toda reclamação de cliente vira discussão de opinião.

O que eu faço antes de ir para produção:

- monto um **conjunto de perguntas reais**, tiradas do uso de verdade, cada uma com a resposta esperada ou com
  os fatos que a resposta precisa conter;
- defino **critérios objetivos**: a resposta cita a fonte? Inventa algo que não está nela? Respeita o formato?
- rodo esse conjunto **a cada mudança** de prompt, de modelo ou de base de conhecimento, como roda um teste.

Não precisa de plataforma cara para começar. Um teste automatizado que chama o fluxo real e confere os
critérios já muda o jogo. Com o tempo, entra um juiz (outro modelo) para os critérios mais subjetivos.

## 2. O custo por chamada é um mistério

A fatura do provedor chega e ninguém sabe dizer qual funcionalidade, nem qual cliente, gastou aquilo.

O mínimo é registrar, em cada chamada, **tokens de entrada e de saída, modelo, funcionalidade e cliente**. Com
isso, a conta deixa de ser surpresa e as decisões aparecem sozinhas. É comum descobrir uma tarefa simples, como
classificar ou resumir, rodando no modelo mais caro, quando um modelo menor dá o mesmo resultado (e o conjunto
de perguntas do item 1 prova isso).

Em produto multi-cliente, isso também é o começo de um limite de uso por cliente, antes que um cliente só
consuma o orçamento do mês.

## 3. A regra de negócio mora no prompt

"Nunca mostre dados de outro cliente", escrito no prompt, é um pedido, não uma garantia. Qualquer texto que
chega ao modelo, inclusive um documento ou um campo preenchido pelo usuário, pode convencê-lo do contrário. É
assim que funciona a *prompt injection*.

A regra tem que estar no código. Num agente com ferramentas, o modelo escolhe **o que** buscar, mas **de quem**
vem da sessão, nunca de um parâmetro que o modelo preenche:

```csharp
// O modelo decide quando chamar. O cliente vem da sessão autenticada, não do modelo.
[Description("Lista as faturas em aberto do cliente desta conversa.")]
public Task<IReadOnlyList<FaturaResumo>> ListarFaturasEmAberto()
    => _faturas.ListarEmAbertoAsync(_sessao.ClienteId);
```

Não importa o que o usuário escreva: a ferramenta só enxerga os dados de quem está conversando. O mesmo vale
para valores, limites e permissões. O prompt orienta o tom, e o código garante as regras.

## 4. O provedor está amarrado no código

Quando a chamada ao modelo está espalhada pelo código com o SDK de um provedor, trocar de modelo vira projeto,
e testar sem gastar token fica difícil.

Em .NET, o **Microsoft.Extensions.AI** resolve isso com uma interface, `IChatClient`. O código de negócio
depende da interface, e qual provedor está por trás vira configuração:

```csharp
public sealed class ResumoDeChamado(IChatClient chat)
{
    public async Task<string> ResumirAsync(string texto, CancellationToken ct = default)
    {
        var resposta = await chat.GetResponseAsync(
        [
            new ChatMessage(ChatRole.System, "Resuma o chamado em até 3 frases, sem inventar dados."),
            new ChatMessage(ChatRole.User, texto),
        ], cancellationToken: ct);

        return resposta.Text;
    }
}
```

Dois ganhos imediatos:

- **trocar de provedor** (OpenAI, Azure OpenAI, Anthropic, Gemini, um modelo local) passa a ser registrar
  outro `IChatClient` na injeção de dependência, e o roteamento por custo do item 2 fica natural;
- **testar sem rede**: nos testes, um `IChatClient` falso devolve respostas roteirizadas, e você testa o fluxo
  inteiro, inclusive o laço de ferramentas, sem chamar o provedor.

## O que fazer na segunda-feira

Se o seu time está levando IA do protótipo para a produção, escolha **um** dos quatro e resolva nesta semana.
Na dúvida, comece pelo primeiro: sem medir, todo o resto é palpite.

Se quiser uma segunda opinião sobre a arquitetura de IA do seu produto, eu faço uma
[call técnica de 30 minutos, sem custo](/engenharia-de-ia/), e digo com franqueza onde vejo risco.
