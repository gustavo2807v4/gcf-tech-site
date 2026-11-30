import Image from "next/image";
import { Quote } from "lucide-react";
import { caseStudies, testimonials, PLACEHOLDER, type CaseStudy, type Testimonial } from "@/content/proof";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const isDev = process.env.NODE_ENV === "development";
const pending = (item: object) => Object.values(item).some((v) => typeof v === "string" && v.includes(PLACEHOLDER));
/** Em produção só entra o que está 100% preenchido; localmente mostra tudo para revisão. */
const visible = <T extends object>(items: T[]) => (isDev ? items : items.filter((i) => !pending(i)));

function initials(name: string) {
  if (name.includes(PLACEHOLDER)) return "?";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

/** Destaca placeholders enquanto o card não está preenchido (só aparece em desenvolvimento). */
function Field({ value, className = "" }: { value: string; className?: string }) {
  const todo = value.includes(PLACEHOLDER);
  return <span className={todo ? `rounded bg-amber-400/10 px-1 text-amber-300 ${className}` : className}>{value}</span>;
}

function CaseCard({ item }: { item: CaseStudy }) {
  const rows = [
    { label: "Desafio", value: item.challenge },
    { label: "O que fizemos", value: item.solution },
  ];
  return (
    <article className={`surface flex h-full flex-col rounded-3xl p-7 sm:p-8 ${pending(item) ? "outline-1 outline-dashed outline-amber-400/40" : ""}`}>
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
        <Field value={item.segment} />
      </p>
      <h3 className="mt-3 text-xl font-semibold">
        <Field value={item.client} />
      </h3>
      <dl className="mt-6 space-y-4 text-sm">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="font-semibold text-snow">{r.label}</dt>
            <dd className="mt-1 leading-relaxed text-silver/80">
              <Field value={r.value} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-6">
        <div className="rounded-2xl border border-electric/25 bg-electric/[0.07] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-electric-soft">Resultado</p>
          <p className="mt-1.5 text-sm leading-relaxed text-snow">
            <Field value={item.result} />
          </p>
        </div>
      </div>
    </article>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className={`surface flex h-full flex-col rounded-3xl p-7 sm:p-8 ${pending(item) ? "outline-1 outline-dashed outline-amber-400/40" : ""}`}>
      <Quote className="size-6 text-electric-soft" aria-hidden />
      <blockquote className="mt-4 flex-1 leading-relaxed text-silver">
        <Field value={item.quote} />
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3 border-t border-silver/[0.08] pt-5">
        {item.photo ? (
          <Image src={item.photo} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-graphite font-display text-sm font-semibold text-electric-soft">
            {initials(item.name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-snow">
            <Field value={item.name} />
          </span>
          <span className="block text-xs text-muted">
            <Field value={item.company} />
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function SocialProof() {
  const cases = visible(caseStudies);
  const quotes = visible(testimonials);
  if (cases.length === 0 && quotes.length === 0) return null;

  return (
    <section id="resultados" aria-labelledby="resultados-title" className="relative py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="resultados-title"
          eyebrow="Resultados"
          title="O que muda no dia a dia de quem contrata."
          description="Casos e depoimentos de clientes da GCF Tech, contados por eles."
        />

        {cases.length > 0 && (
          <ul className={`mt-16 grid gap-6 ${cases.length > 1 ? "md:grid-cols-2" : ""} ${cases.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {cases.map((c, i) => (
              <Reveal as="li" key={i} delay={i * 100}>
                <CaseCard item={c} />
              </Reveal>
            ))}
          </ul>
        )}

        {quotes.length > 0 && (
          <ul className={`grid gap-6 ${cases.length > 0 ? "mt-6" : "mt-16"} ${quotes.length > 1 ? "md:grid-cols-2" : ""} ${quotes.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {quotes.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 100}>
                <TestimonialCard item={t} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
