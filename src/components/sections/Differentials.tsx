import { Fingerprint, Wrench, Crosshair, Network, MessagesSquare, Gauge } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const differentials = [
  { icon: Fingerprint, title: "Soluções personalizadas", text: "Cada projeto é construído para a realidade da sua empresa, sem modelos genéricos." },
  { icon: Wrench, title: "Tecnologia aplicada a problemas reais", text: "Usamos tecnologia para resolver gargalos concretos, não para seguir tendências." },
  { icon: Crosshair, title: "Desenvolvimento orientado a objetivos", text: "Decisões técnicas guiadas pelo que o negócio precisa alcançar." },
  { icon: Network, title: "Integração entre ferramentas", text: "Conectamos o que você já usa para que tudo funcione como um só sistema." },
  { icon: MessagesSquare, title: "Atendimento próximo e transparente", text: "Comunicação clara em cada etapa, com você acompanhando o andamento." },
  { icon: Gauge, title: "Foco em eficiência e resultados", text: "Soluções pensadas para economizar tempo e simplificar a operação." },
];

export function Differentials() {
  return (
    <section aria-labelledby="diferenciais-title" className="relative overflow-hidden border-y border-silver/[0.06] bg-ink-2 py-24 sm:py-32">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-site relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="diferenciais-title"
              eyebrow="Diferenciais"
              title={
                <>
                  Mais do que tecnologia. <span className="text-muted">Soluções pensadas para o seu negócio.</span>
                </>
              }
              description="Nosso trabalho começa entendendo a sua operação e só termina quando a solução faz diferença no dia a dia da empresa."
            />
          </div>
        </div>

        <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:col-span-7">
          {differentials.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 90}>
              <div className="group flex gap-5 border-t border-silver/[0.09] py-7">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-graphite text-electric-soft ring-1 ring-silver/10 transition-all duration-500 group-hover:bg-electric group-hover:text-white group-hover:ring-electric">
                  <Icon className="size-[1.1rem]" aria-hidden />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
