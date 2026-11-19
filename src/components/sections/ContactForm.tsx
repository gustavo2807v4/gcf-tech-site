"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, ChevronDown } from "lucide-react";
import { serviceOptions, normalizeLead, validateLead, LIMITS, type LeadErrors, type LeadInput } from "@/lib/lead";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { trackEvent } from "@/components/Analytics";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; showFallback: boolean };

type Props = {
  /** Link de WhatsApp (já montado no servidor) ou null se não configurado. */
  whatsappBase: string | null;
  email: string;
};

const empty: LeadInput = { name: "", company: "", contact: "", service: "", message: "" };

const fieldBase =
  "w-full rounded-xl border bg-ink/60 px-4 py-3 text-[0.95rem] text-snow placeholder:text-muted/60 transition-colors duration-200 focus:border-electric focus:bg-ink focus:outline-none focus:ring-4 focus:ring-electric/15";

export function ContactForm({ whatsappBase, email }: Props) {
  const [values, setValues] = useState<LeadInput>(empty);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof LeadInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: keyof LeadInput, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validateLead(normalizeLead(next)));
  };

  const blur = (key: keyof LeadInput) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validateLead(normalizeLead(values)));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;

    const lead = normalizeLead(values);
    const found = validateLead(lead);
    setErrors(found);
    setTouched({ name: true, company: true, contact: true, service: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: LeadErrors };

      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        trackEvent("orcamento-enviado", { servico: lead.service || "nao-informado" });
        setValues(empty);
        setTouched({});
        return;
      }
      if (data.error === "validation" && data.fields) {
        setErrors(data.fields);
        setStatus({ kind: "error", message: "Revise os campos destacados e tente novamente.", showFallback: false });
        return;
      }
      const hasChannels = Boolean(whatsappBase || email);
      const messages: Record<string, string> = {
        not_configured: hasChannels
          ? "O envio automático do formulário ainda não está ativo. Por favor, use um dos canais abaixo para falar com a gente."
          : "O envio automático do formulário ainda não está ativo. Por favor, tente novamente mais tarde.",
        rate_limited: "Recebemos muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.",
        delivery_failed: hasChannels
          ? "Não conseguimos enviar sua mensagem agora. Tente novamente em instantes ou use um dos canais abaixo."
          : "Não conseguimos enviar sua mensagem agora. Tente novamente em instantes.",
      };
      setStatus({
        kind: "error",
        message: messages[data.error ?? ""] ?? "Algo deu errado no envio. Tente novamente em instantes.",
        showFallback: true,
      });
    } catch {
      setStatus({ kind: "error", message: "Sem conexão com o servidor. Verifique sua internet e tente novamente.", showFallback: true });
    }
  }

  const err = (key: keyof LeadInput) => (touched[key] ? errors[key] : undefined);

  const whatsappWithLead = () => {
    if (!whatsappBase) return null;
    const lead = normalizeLead(values);
    const text = [
      "Olá, GCF Tech! Vim pelo site e gostaria de solicitar um orçamento.",
      lead.name && `Nome: ${lead.name}`,
      lead.company && `Empresa: ${lead.company}`,
      lead.service && `Serviço: ${lead.service}`,
      lead.message && `Projeto: ${lead.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = new URL(whatsappBase);
    url.searchParams.set("text", text);
    return url.toString();
  };

  if (status.kind === "success") {
    return (
      <div role="status" className="surface flex flex-col items-start rounded-3xl p-8 sm:p-10">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-electric/15">
          <CheckCircle2 className="size-7 text-electric-soft" aria-hidden />
        </span>
        <h3 className="mt-6 text-2xl font-semibold">Solicitação enviada!</h3>
        <p className="mt-3 max-w-md leading-relaxed text-silver/80">
          Obrigado por compartilhar sua ideia. Vamos analisar as informações e retornar pelo contato que você informou.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClasses("secondary", "md", "mt-8")}>
          Enviar outra solicitação
        </button>
      </div>
    );
  }

  const submitting = status.kind === "submitting";
  const fallbackWa = status.kind === "error" && status.showFallback ? whatsappWithLead() : null;

  return (
    <form
      ref={formRef}
      id="orcamento"
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="form-title"
      className="surface relative rounded-3xl p-6 sm:p-9"
    >
      <h3 id="form-title" className="text-xl font-semibold">
        Solicitar orçamento
      </h3>
      <p className="mt-1.5 text-sm text-muted">Campos com * são obrigatórios.</p>

      {/* Honeypot anti-spam (invisível para pessoas) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Não preencha este campo
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome *" error={err("name")}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name.max}
            placeholder="Seu nome"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={!!err("name")}
            aria-describedby={err("name") ? "name-error" : undefined}
            className={`${fieldBase} ${err("name") ? "border-red-400/60" : "border-silver/12"}`}
          />
        </Field>

        <Field id="company" label="Empresa" hint="opcional" error={err("company")}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company.max}
            placeholder="Nome da empresa"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            onBlur={() => blur("company")}
            aria-invalid={!!err("company")}
            aria-describedby={err("company") ? "company-error" : undefined}
            className={`${fieldBase} ${err("company") ? "border-red-400/60" : "border-silver/12"}`}
          />
        </Field>

        <Field id="contact" label="E-mail ou WhatsApp *" error={err("contact")}>
          <input
            id="contact"
            name="contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.contact.max}
            placeholder="E-mail ou WhatsApp com DDD"
            value={values.contact}
            onChange={(e) => update("contact", e.target.value)}
            onBlur={() => blur("contact")}
            aria-invalid={!!err("contact")}
            aria-describedby={err("contact") ? "contact-error" : undefined}
            className={`${fieldBase} ${err("contact") ? "border-red-400/60" : "border-silver/12"}`}
          />
        </Field>

        <Field id="service" label="Serviço desejado *" error={err("service")}>
          <div className="relative">
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={(e) => {
                update("service", e.target.value);
                setTouched((t) => ({ ...t, service: true }));
              }}
              onBlur={() => blur("service")}
              aria-invalid={!!err("service")}
              aria-describedby={err("service") ? "service-error" : undefined}
              className={`${fieldBase} appearance-none pr-10 ${values.service ? "" : "text-muted/70"} ${
                err("service") ? "border-red-400/60" : "border-silver/12"
              }`}
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt} className="bg-graphite text-snow">
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
          </div>
        </Field>

        <Field id="message" label="Descrição do projeto *" error={err("message")} className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={LIMITS.message.max}
            placeholder="Conte o que sua empresa precisa, qual desafio quer resolver e, se houver, prazos ou referências."
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={!!err("message")}
            aria-describedby={`message-count${err("message") ? " message-error" : ""}`}
            className={`${fieldBase} min-h-[140px] resize-y ${err("message") ? "border-red-400/60" : "border-silver/12"}`}
          />
          <p id="message-count" className="mt-1.5 text-right text-xs text-muted/70">
            {values.message.length}/{LIMITS.message.max}
          </p>
        </Field>
      </div>

      {status.kind === "error" && (
        <div role="alert" className="mt-6 rounded-2xl border border-red-400/25 bg-red-500/[0.06] p-4 text-sm">
          <p className="flex gap-2.5 text-red-200">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            {status.message}
          </p>
          {status.showFallback && (fallbackWa || email) && (
            <div className="mt-4 flex flex-wrap gap-2 pl-6">
              {fallbackWa && (
                <a href={fallbackWa} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "md")}>
                  <WhatsAppIcon className="size-4" /> Enviar pelo WhatsApp
                </a>
              )}
              {email && (
                <a href={`mailto:${email}?subject=${encodeURIComponent("Pedido de orçamento — site")}`} className={buttonClasses("secondary", "md")}>
                  Enviar por e-mail
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted/80">
          Seus dados serão usados apenas para responder a esta solicitação.
        </p>
        <button type="submit" disabled={submitting} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Enviando...
            </>
          ) : (
            <>
              Enviar solicitação
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-silver">
        {label}
        {hint && <span className="text-xs font-normal text-muted/70">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
          <AlertCircle className="size-3.5" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}
