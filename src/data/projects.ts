export interface Project {
  name: string;
  description: string;
  tags: string[];
  url: string;
  /** Texto do link no card. */
  rotulo: string;
  /** Abre fora do site (nova aba). */
  externo: boolean;
  highlight?: boolean;
}

export const projects: Project[] = [
  {
    name: "dotnet-rag-documents",
    description:
      "Pipeline RAG completo em .NET 9: ingere documentos, armazena vetores no PostgreSQL com pgvector e responde perguntas com fontes citadas. Suporta Azure OpenAI e Ollama via configuração.",
    tags: ["C#", ".NET 9", "RAG", "pgvector", "Azure OpenAI", "Ollama", "Clean Architecture", "CQRS"],
    url: "https://github.com/alexandrecampos-dev/dotnet-rag-documents",
    rotulo: "Ver repositório",
    externo: true,
    highlight: true,
  },
  {
    name: "dotnet-mcp-library",
    description:
      "Servidor MCP em .NET 9 que expõe um domínio de biblioteca como ferramentas tipadas para o Claude. Referência de integração .NET com Model Context Protocol sem Python ou Node.js.",
    tags: ["C#", ".NET 9", "MCP", "Model Context Protocol", "Clean Architecture", "CQRS", "MediatR"],
    url: "https://github.com/alexandrecampos-dev/dotnet-mcp-library",
    rotulo: "Ver repositório",
    externo: true,
    highlight: true,
  },
  {
    name: "Assistente de IA para clínicas",
    description:
      "Produto próprio: agente com ferramentas que conversa, agenda, remarca e confirma consultas pelo Telegram e pelo WhatsApp. Clean Architecture, guardrails em camadas e 191 testes automatizados. Código privado, mostrado em call.",
    tags: ["C#", ".NET 10", "Microsoft.Extensions.AI", "Agentes", "Guardrails", "Docker"],
    url: "/engenharia-de-ia/#prova",
    rotulo: "Ver a demonstração e a arquitetura",
    externo: false,
    highlight: false,
  },
];
