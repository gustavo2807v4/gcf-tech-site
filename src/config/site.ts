/**
 * Configuração central da GCF Tech.
 *
 * Contatos públicos vêm de variáveis de ambiente (veja .env.example).
 * Quando um contato não está configurado, o site simplesmente o oculta —
 * nenhuma informação fictícia é exibida.
 */

const clean = (value: string | undefined) => (value ?? "").trim();

const whatsappNumber = clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, "");
const email = clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL);
const instagram = clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL);

export const siteConfig = {
  name: "GCF Tech",
  slogan: "Ideias em Soluções Digitais.",
  description:
    "A GCF Tech desenvolve sites, sistemas personalizados, inteligência artificial aplicada, agentes inteligentes, automações e integrações para empresas que querem evoluir com a tecnologia.",
  shortDescription:
    "Empresa de tecnologia que desenvolve soluções digitais personalizadas — de sites e sistemas a automações e inteligência artificial aplicada aos negócios.",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",

  contact: {
    whatsappNumber,
    /** Mensagem inicial padrão do WhatsApp (editável). */
    whatsappMessage:
      "Olá, GCF Tech! Vim pelo site e gostaria de conversar sobre um projeto para a minha empresa.",
    email,
    instagram,
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Projetos", href: "#projetos" },
    { label: "Sobre nós", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],
} as const;

/** Monta um link wa.me com mensagem personalizada. Retorna null se o número não estiver configurado. */
export function whatsappLink(message: string = siteConfig.contact.whatsappMessage): string | null {
  if (!siteConfig.contact.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Destino do botão "Fale com um especialista": WhatsApp quando configurado, senão o formulário. */
export function specialistHref(message?: string): { href: string; external: boolean } {
  const wa = whatsappLink(message);
  return wa ? { href: wa, external: true } : { href: "#contato", external: false };
}
