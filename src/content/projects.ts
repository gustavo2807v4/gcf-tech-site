/**
 * Portfólio da GCF Tech.
 *
 * Para adicionar um projeto, inclua um novo objeto neste array.
 * - `visual.kind` escolhe um dos mockups ilustrativos já prontos
 *   ("store" | "ad-generator" | "offers-bot"), OU
 * - `visual.kind: "image"` com `src` (em /public) para usar uma captura real da tela.
 *
 * Regras de conteúdo: não incluir nomes de clientes, métricas ou depoimentos
 * que não sejam reais e autorizados.
 */

export type ProjectVisual =
  | { kind: "store" }
  | { kind: "ad-generator" }
  | { kind: "offers-bot" }
  | { kind: "image"; src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  /** O que a solução faz — capacidades, não resultados. */
  highlights: string[];
  stack: string[];
  visual: ProjectVisual;
};

export const projects: Project[] = [
  {
    slug: "plataforma-loja-virtual",
    title: "Plataforma de loja virtual",
    category: "Desenvolvimento Web · E‑commerce",
    description:
      "Plataforma de e-commerce com catálogo de produtos, carrinho e área administrativa para gerenciar a operação de vendas online.",
    highlights: ["Catálogo e vitrine de produtos", "Carrinho e fluxo de compra", "Painel administrativo"],
    stack: ["Web", "E-commerce", "Painel admin"],
    visual: { kind: "store" },
  },
  {
    slug: "gerador-automatizado-de-anuncios",
    title: "Gerador automatizado de anúncios",
    category: "Inteligência Artificial · Automação",
    description:
      "Ferramenta que gera anúncios a partir das informações de um produto, automatizando a criação de textos e peças para divulgação.",
    highlights: ["Entrada de dados do produto", "Geração automática de textos", "Variações prontas para publicar"],
    stack: ["IA generativa", "Automação", "Web app"],
    visual: { kind: "ad-generator" },
  },
  {
    slug: "robo-de-ofertas-shopee-mercado-livre",
    title: "Robô de publicação de ofertas",
    category: "Automação · Integrações",
    description:
      "Robô que coleta ofertas da Shopee e do Mercado Livre e automatiza a publicação, eliminando o trabalho manual de divulgação.",
    highlights: ["Coleta de ofertas em marketplaces", "Formatação automática", "Publicação programada"],
    stack: ["Shopee", "Mercado Livre", "Bot de automação"],
    visual: { kind: "offers-bot" },
  },
];
