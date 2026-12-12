/**
 * Dados estruturados (schema.org em JSON-LD) que o Google, o Bing e as LLMs leem para entender
 * quem é o Alexandre, o que ele oferece e quanto custa. Ficam num lugar só e entram no <head>
 * de todas as páginas pelo Layout. Ao mudar preço ou serviço, mude aqui e em engenharia-de-ia.astro.
 *
 * Regra: nada de nome, número ou projeto das empresas onde o Alexandre trabalha.
 */
import { EMAIL } from "./contact";

export const SITE = "https://alexandrecamposia.com.br";
export const OG_IMAGE = `${SITE}/og-image.jpg`;

const PERSON_ID = `${SITE}/#alexandre`;
const SERVICE_ID = `${SITE}/engenharia-de-ia/#servico`;

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Alexandre Campos",
  alternateName: "Alexandre Rocha de Campos",
  jobTitle: "Arquiteto de IA e Engenheiro .NET Sênior",
  description:
    "Arquiteto de IA e engenheiro .NET sênior. Leva agentes, RAG e servidores MCP do protótipo à produção, com testes, avaliação das respostas, custo de LLM medido e segurança (prompt injection, LGPD). Já estruturou uma área de IA do zero, com gateway multi-LLM, cobrança por consumo de tokens por cliente e governança de IA (NIST AI RMF, OWASP Top 10 para LLM). Atende software houses e empresas de todo o Brasil, remoto, em português.",
  url: `${SITE}/`,
  image: `${SITE}/photo-about.jpg`,
  email: `mailto:${EMAIL}`,
  telephone: "+55-67-98144-1716",
  address: { "@type": "PostalAddress", addressLocality: "Campo Grande", addressRegion: "MS", addressCountry: "BR" },
  knowsLanguage: ["pt-BR"],
  knowsAbout: [
    "Arquitetura de IA",
    "Engenharia de IA",
    "LLM em produção",
    "RAG (Retrieval-Augmented Generation)",
    "Agentes de IA",
    "Model Context Protocol (MCP)",
    "Guardrails e prompt injection",
    "Avaliação de LLM (evals)",
    "FinOps de IA e custo de LLM",
    "Multi-LLM com fallback",
    "Cobrança por consumo de tokens em SaaS",
    "Governança de IA (NIST AI RMF, ISO/IEC 42001)",
    "OWASP Top 10 para LLM",
    "Observabilidade de IA com OpenTelemetry",
    "LGPD aplicada a IA",
    "C#",
    ".NET",
    "Microsoft.Extensions.AI",
    "Microsoft Agent Framework",
    "PostgreSQL e pgvector",
  ],
  hasCredential: [
    // A pós em IA entra aqui quando for concluída: hasCredential declara título obtido.
    { "@type": "EducationalOccupationalCredential", name: "MBA em Gestão de Negócios de Tecnologia da Informação", credentialCategory: "MBA" },
  ],
  sameAs: [
    "https://www.linkedin.com/in/alexandre-campos-3725b18b/",
    "https://github.com/alexandrecampos-dev",
  ],
};

const oferta = (name: string, description: string, price: object) => ({
  "@type": "Offer",
  name,
  description,
  priceCurrency: "BRL",
  priceSpecification: { "@type": "PriceSpecification", priceCurrency: "BRL", ...price },
  availability: "https://schema.org/InStock",
  // Validade dos preços publicados: atualizar junto com as páginas e o llms.txt.
  priceValidUntil: "2027-03-31",
});

export const servicoEngenhariaIA = {
  "@type": "ProfessionalService",
  "@id": SERVICE_ID,
  name: "Alexandre Campos · Engenharia e arquitetura de IA",
  legalName: "AGIL GESTAO DE PROJETOS TECNOLOGIA CONSULTORIA E TREINAMENTOS LTDA",
  taxID: "34.029.564/0001-79",
  description:
    "Consultoria de arquitetura e engenharia de IA para software houses, SaaS e times de TI: diagnóstico de IA, prova de conceito até a produção e arquiteto de IA mensal. RAG com fonte citada, agentes com guardrails, servidores MCP em .NET, avaliação automatizada e custo de LLM sob controle.",
  url: `${SITE}/engenharia-de-ia/`,
  image: `${SITE}/photo-about.jpg`,
  founder: { "@id": PERSON_ID },
  employee: { "@id": PERSON_ID },
  areaServed: { "@type": "Country", name: "Brasil" },
  availableLanguage: ["pt-BR"],
  address: { "@type": "PostalAddress", addressLocality: "Campo Grande", addressRegion: "MS", addressCountry: "BR" },
  telephone: "+55-67-98144-1716",
  email: EMAIL,
  priceRange: "R$ 2.800 a R$ 11.000+",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Formatos de contratação",
    itemListElement: [
      oferta(
        "Diagnóstico de IA",
        "Em até 2 semanas: leitura da arquitetura e do código, casos de uso de IA priorizados com custo por chamada, riscos de segurança e LGPD, arquitetura recomendada e plano de prova de conceito.",
        { price: 4800 },
      ),
      oferta(
        "Prova de conceito até a produção",
        "Escopo curto com critério de sucesso combinado antes; código no repositório do cliente, testes, avaliação das respostas, observabilidade e documentação.",
        { minPrice: 11000 },
      ),
      oferta(
        "Arquiteto de IA mensal (10 h)",
        "Revisão de arquitetura e dos PRs de IA, call semanal com o time, apoio em incidentes e decisões de modelo e custo.",
        { price: 2800, unitText: "MONTH" },
      ),
      oferta(
        "Arquiteto de IA mensal (20 h)",
        "O mesmo formato com 20 horas por mês.",
        { price: 5000, unitText: "MONTH" },
      ),
    ],
  },
};

export const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#site`,
  url: `${SITE}/`,
  name: "Alexandre Campos · Arquiteto de IA",
  inLanguage: "pt-BR",
  publisher: { "@id": PERSON_ID },
};

/** Monta o bloco JSON-LD de uma página: pessoa e site sempre, mais o que a página acrescentar. */
export function jsonLd(extra: object[] = []) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [website, person, ...extra] });
}

/** Assistente de IA para empresas (/ia-para-empresas/). Preço igual ao da página e ao de clínicas. */
export const servicoIAEmpresas = {
  "@type": "Service",
  "@id": `${SITE}/ia-para-empresas/#servico`,
  name: "Inteligência artificial para empresas: assistente no WhatsApp, IA sobre documentos e automação",
  serviceType: "Implantação de inteligência artificial",
  provider: { "@id": PERSON_ID },
  url: `${SITE}/ia-para-empresas/`,
  areaServed: [{ "@type": "City", name: "Campo Grande" }, { "@type": "Country", name: "Brasil" }],
  offers: oferta(
    "Assistente de atendimento no WhatsApp",
    "Implantação a partir de R$ 2.900 e mensalidade a partir de R$ 490, com hospedagem, IA, monitoramento e suporte. Outros projetos com proposta de preço fechado.",
    { minPrice: 2900 },
  ),
};

/** Assistente de IA para clínicas (/clinicas/). */
export const servicoClinicas = {
  "@type": "Service",
  "@id": `${SITE}/clinicas/#servico`,
  name: "Assistente de IA no WhatsApp para clínicas e consultórios",
  serviceType: "Atendimento automatizado com IA para clínicas",
  provider: { "@id": PERSON_ID },
  url: `${SITE}/clinicas/`,
  areaServed: [{ "@type": "City", name: "Campo Grande" }, { "@type": "Country", name: "Brasil" }],
  audience: { "@type": "Audience", audienceType: "Clínicas médicas, odontológicas, de estética, fisioterapia e psicologia" },
  offers: oferta(
    "Assistente de IA para clínicas",
    "Implantação a partir de R$ 2.900 e mensalidade a partir de R$ 490, com hospedagem, IA, monitoramento e suporte. Teste gratuito.",
    { minPrice: 2900 },
  ),
};

/** FAQPage a partir de pares pergunta e resposta. */
export const faqPage = (faq: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
