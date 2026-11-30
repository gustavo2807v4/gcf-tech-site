/**
 * Prova social: casos reais e depoimentos.
 *
 * COMO EDITAR
 * - Troque cada "[PREENCHER: ...]" pelo dado real (com autorização do cliente).
 * - Pode apagar ou adicionar objetos nos arrays — a seção se ajusta sozinha.
 * - Foto do depoimento é opcional: coloque o arquivo em /public/depoimentos/ e informe
 *   `photo: "/depoimentos/arquivo.jpg"`. Sem foto, aparecem as iniciais do nome.
 *
 * SEGURANÇA
 * - Rodando localmente (npm run dev) os placeholders aparecem destacados, para você ver o layout.
 * - No site publicado, um card só aparece quando NÃO tem mais nenhum "[PREENCHER". Se nenhum
 *   card estiver completo, a seção inteira fica oculta. Nada incompleto chega ao visitante.
 *
 * Regra: não usar clientes, textos ou resultados que não sejam reais e autorizados.
 */

export type CaseStudy = {
  /** Nome do cliente ou, se ele preferir não aparecer, só o segmento. */
  client: string;
  segment: string;
  challenge: string;
  solution: string;
  /** Resultado observado de verdade. Prefira fatos verificáveis ("passou a responder em minutos"). */
  result: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  /** Cargo e empresa, ex.: "Proprietária, Loja X". */
  company: string;
  photo?: string;
};

export const PLACEHOLDER = "[PREENCHER";

export const caseStudies: CaseStudy[] = [
  {
    client: "[PREENCHER: nome do cliente ou 'Cliente do segmento X']",
    segment: "[PREENCHER: segmento — ex.: comércio, clínica, prestador de serviço]",
    challenge: "[PREENCHER: qual era o problema antes]",
    solution: "[PREENCHER: o que a GCF Tech fez]",
    result: "[PREENCHER: resultado real observado]",
  },
  {
    client: "[PREENCHER: nome do cliente ou 'Cliente do segmento X']",
    segment: "[PREENCHER: segmento]",
    challenge: "[PREENCHER: qual era o problema antes]",
    solution: "[PREENCHER: o que a GCF Tech fez]",
    result: "[PREENCHER: resultado real observado]",
  },
  {
    client: "[PREENCHER: nome do cliente ou 'Cliente do segmento X']",
    segment: "[PREENCHER: segmento]",
    challenge: "[PREENCHER: qual era o problema antes]",
    solution: "[PREENCHER: o que a GCF Tech fez]",
    result: "[PREENCHER: resultado real observado]",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "[PREENCHER: texto do depoimento, nas palavras do cliente]",
    name: "[PREENCHER: nome do cliente]",
    company: "[PREENCHER: cargo e empresa]",
  },
  {
    quote: "[PREENCHER: texto do depoimento, nas palavras do cliente]",
    name: "[PREENCHER: nome do cliente]",
    company: "[PREENCHER: cargo e empresa]",
  },
  {
    quote: "[PREENCHER: texto do depoimento, nas palavras do cliente]",
    name: "[PREENCHER: nome do cliente]",
    company: "[PREENCHER: cargo e empresa]",
  },
];
