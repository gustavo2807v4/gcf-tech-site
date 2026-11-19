/**
 * Validação do pedido de orçamento — compartilhada entre o formulário (cliente)
 * e a rota /api/contact (servidor), garantindo as mesmas regras nos dois lados.
 */
import { services } from "@/content/services";

export const serviceOptions = [...services.map((s) => s.title), "Ainda não sei / Outro"] as const;

export type LeadInput = {
  name: string;
  company: string;
  contact: string;
  service: string;
  message: string;
};

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

export const LIMITS = {
  name: { min: 2, max: 80 },
  company: { max: 100 },
  contact: { max: 120 },
  message: { min: 20, max: 2000 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function contactKind(value: string): "email" | "phone" | null {
  const v = value.trim();
  if (EMAIL_RE.test(v)) return "email";
  const digits = v.replace(/\D/g, "");
  if (/^[\d\s()+.-]+$/.test(v) && digits.length >= 10 && digits.length <= 13) return "phone";
  return null;
}

export function normalizeLead(raw: Partial<Record<keyof LeadInput, unknown>>): LeadInput {
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    name: s(raw.name).replace(/\s+/g, " "),
    company: s(raw.company).replace(/\s+/g, " "),
    contact: s(raw.contact),
    service: s(raw.service),
    message: s(raw.message),
  };
}

export function validateLead(lead: LeadInput): LeadErrors {
  const errors: LeadErrors = {};

  if (lead.name.length < LIMITS.name.min) errors.name = "Informe seu nome.";
  else if (lead.name.length > LIMITS.name.max) errors.name = `Use no máximo ${LIMITS.name.max} caracteres.`;

  if (lead.company.length > LIMITS.company.max) errors.company = `Use no máximo ${LIMITS.company.max} caracteres.`;

  if (!lead.contact) errors.contact = "Informe um e-mail ou WhatsApp para retorno.";
  else if (lead.contact.length > LIMITS.contact.max || !contactKind(lead.contact))
    errors.contact = "Digite um e-mail válido ou um telefone com DDD.";

  if (!lead.service) errors.service = "Selecione o serviço desejado.";
  else if (!(serviceOptions as readonly string[]).includes(lead.service)) errors.service = "Selecione uma opção da lista.";

  if (lead.message.length < LIMITS.message.min)
    errors.message = `Conte um pouco mais sobre o projeto (mínimo de ${LIMITS.message.min} caracteres).`;
  else if (lead.message.length > LIMITS.message.max) errors.message = `Use no máximo ${LIMITS.message.max} caracteres.`;

  return errors;
}
