import type { LucideIcon } from "lucide-react";
import { AppWindow, Blocks, BrainCircuit, Bot, Workflow, Cable } from "lucide-react";

export type Service = {
  id: string;
  title: string;
  summary: string;
  /** Pontos curtos exibidos no card. */
  items: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "desenvolvimento-web",
    title: "Desenvolvimento Web",
    summary: "Sites institucionais, landing pages, lojas virtuais e plataformas digitais rápidas, seguras e preparadas para converter.",
    items: ["Sites institucionais", "Landing pages", "Lojas virtuais", "Plataformas web"],
    icon: AppWindow,
  },
  {
    id: "sistemas-personalizados",
    title: "Sistemas Personalizados",
    summary: "Sistemas sob medida para organizar operações, centralizar informações e atender necessidades que soluções prontas não cobrem.",
    items: ["Painéis de gestão", "Fluxos internos", "Controle operacional"],
    icon: Blocks,
  },
  {
    id: "inteligencia-artificial",
    title: "Inteligência Artificial",
    summary: "IA aplicada ao dia a dia da empresa para qualificar atendimentos, apoiar análises e tornar processos mais inteligentes.",
    items: ["Atendimento assistido", "Análise de dados", "Geração de conteúdo"],
    icon: BrainCircuit,
  },
  {
    id: "agentes-inteligentes",
    title: "Agentes Inteligentes",
    summary: "Agentes automatizados que executam tarefas, consultam informações e auxiliam a equipe em operações recorrentes.",
    items: ["Tarefas autônomas", "Consulta a sistemas", "Apoio à equipe"],
    icon: Bot,
  },
  {
    id: "automacao-empresarial",
    title: "Automação Empresarial",
    summary: "Automatização de tarefas repetitivas e fluxos de trabalho para que o time foque no que realmente gera valor.",
    items: ["Fluxos automáticos", "Rotinas agendadas", "Menos trabalho manual"],
    icon: Workflow,
  },
  {
    id: "integracoes-digitais",
    title: "Integrações Digitais",
    summary: "Conexão entre plataformas, APIs e ferramentas que a empresa já utiliza, para que os dados circulem sem retrabalho.",
    items: ["APIs e webhooks", "Marketplaces", "Ferramentas de gestão"],
    icon: Cable,
  },
];
