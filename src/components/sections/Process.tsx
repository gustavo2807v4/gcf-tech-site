import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { title: "Entendimento", text: "Conhecemos o negócio e identificamos oportunidades." },
  { title: "Planejamento", text: "Definimos a melhor solução tecnológica." },
  { title: "Desenvolvimento", text: "Construímos e testamos a solução." },
  { title: "Entrega e evolução", text: "Disponibilizamos o projeto e planejamos melhorias." },
];

export function Process() {
  return (
    <section aria-labelledby="processo-title" className="relative overflow-hidden border-y border-silver/[0.06] bg-ink-2 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="processo-title"
          eyebrow="Processo de trabalho"
          title="Da ideia à solução."
          description="Um processo claro, em etapas, para que você saiba exatamente o que está acontecendo em cada fase do projeto."
          align="center"
        />

        <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* trilho conectando as etapas (desktop) */}
          <div aria-hidden className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-electric/0 via-electric/50 to-electric/0 lg:block" />
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="relative">
              <div className="flex flex-col items-start lg:items-center lg:text-center">
                <span className="relative flex size-14 items-center justify-center rounded-2xl border border-electric/35 bg-ink font-display text-lg font-semibold text-snow shadow-[0_0_40px_-12px_rgb(8_123_250/0.9)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
