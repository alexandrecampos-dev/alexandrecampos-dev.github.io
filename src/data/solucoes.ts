/** As três portas de entrada do site, na ordem de prioridade (engenharia de IA primeiro). Alimentam o menu, a seção da home e os links cruzados das landings. */
export interface Solucao {
  href: string;
  /** Rótulo curto, para o menu. */
  label: string;
  /** Título do cartão na home. */
  titulo: string;
  desc: string;
  para: string;
  icon: string;
  /** Linha de entrada com preço, mostrada no cartão da home. */
  entrada: string;
}

export const solucoes: Solucao[] = [
  {
    href: "/engenharia-de-ia/",
    label: "Engenharia de IA",
    titulo: "Engenharia de IA para o seu produto",
    desc: "RAG, agentes, servidores MCP e guardrails em .NET, entregues com testes e avaliação, prontos para produção.",
    para: "Software houses, SaaS e times de TI",
    icon: "fa-solid fa-code",
    entrada: "Diagnóstico de IA por R$ 4.800 · Arquiteto de IA mensal a partir de R$ 2.800",
  },
  {
    href: "/ia-para-empresas/",
    label: "IA para empresas",
    titulo: "IA para a sua empresa",
    desc: "Assistente no WhatsApp e no Telegram, IA sobre os seus documentos e automação de processos, com escopo e preço fechados.",
    para: "Donos e gestores de pequenas e médias empresas",
    icon: "fa-solid fa-building",
    entrada: "Assistente no WhatsApp a partir de R$ 2.900 + R$ 490/mês · proposta com preço fechado",
  },
  {
    href: "/clinicas/",
    label: "Clínicas",
    titulo: "Assistente para clínicas",
    desc: "Responde pacientes 24h, agenda, confirma consultas e reduz faltas, sem sobrecarregar a recepção.",
    para: "Clínicas médicas, odonto, estética, fisio e psicologia",
    icon: "fa-solid fa-stethoscope",
    entrada: "A partir de R$ 2.900 + R$ 490/mês · teste gratuito",
  },
];
