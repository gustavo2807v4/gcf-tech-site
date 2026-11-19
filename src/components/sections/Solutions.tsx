import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(8_123_250/0.08),transparent)]" />
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="solucoes-title"
            eyebrow="Soluções"
            title="Tecnologia completa, do site à inteligência artificial."
            description="Atuamos em diferentes frentes para entregar a solução que faz sentido para cada desafio — isoladas ou combinadas em um mesmo projeto."
          />
          <Reveal delay={100}>
            <a href="#contato" className="inline-flex items-center gap-2 text-sm font-semibold text-electric-soft transition-colors hover:text-snow">
              Conversar sobre um projeto
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, summary, items, icon: Icon }, i) => (
            <Reveal as="li" key={id} delay={(i % 3) * 90} className="h-full">
              <article
                id={id}
                className="group surface relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-electric/30"
              >
                {/* brilho no hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-electric/0 blur-3xl transition-colors duration-700 group-hover:bg-electric/15"
                />
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-electric/25 bg-gradient-to-b from-electric/20 to-electric/5 text-electric-soft shadow-[0_0_30px_-10px_rgb(8_123_250/0.8)]">
                    <Icon className="size-[1.35rem]" aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-muted/70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{summary}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {items.map((item) => (
                    <li key={item} className="rounded-full border border-silver/10 bg-white/[0.02] px-3 py-1 text-xs text-silver/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
