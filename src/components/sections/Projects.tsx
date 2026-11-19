import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { projects, type ProjectVisual } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StoreMockup, AdGeneratorMockup, OffersBotMockup } from "@/components/mockups/Mockups";

function Visual({ visual }: { visual: ProjectVisual }) {
  switch (visual.kind) {
    case "store":
      return <StoreMockup />;
    case "ad-generator":
      return <AdGeneratorMockup />;
    case "offers-bot":
      return <OffersBotMockup />;
    case "image":
      return (
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-auto w-full rounded-2xl border border-silver/12"
        />
      );
  }
}

export function Projects() {
  return (
    <section id="projetos" aria-labelledby="projetos-title" className="relative py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="projetos-title"
          eyebrow="Projetos"
          title="Soluções que já saíram do papel."
          description="Alguns projetos desenvolvidos pela GCF Tech — de plataformas web a automações que trabalham sozinhas."
        />

        <ol className="mt-16 space-y-8 lg:space-y-10">
          {projects.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <li key={project.slug}>
                <Reveal>
                  <article
                    aria-labelledby={`projeto-${project.slug}`}
                    className="surface grid items-center gap-10 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12"
                  >
                    {/* Visual */}
                    <div className={`relative ${reversed ? "lg:order-2" : ""}`}>
                      <div aria-hidden className="absolute inset-0 -z-0 rounded-full bg-electric/10 blur-[80px]" />
                      <div aria-hidden className="relative pb-8 sm:pb-10">
                        <Visual visual={project.visual} />
                      </div>
                      {project.visual.kind !== "image" && (
                        <p className="relative text-center text-[0.7rem] text-muted/80 lg:text-left">Representação ilustrativa da interface</p>
                      )}
                    </div>

                    {/* Conteúdo */}
                    <div className={reversed ? "lg:order-1" : ""}>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-electric-soft">{String(i + 1).padStart(2, "0")}</span>
                        <span className="h-px w-8 bg-silver/20" aria-hidden />
                        <span className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted sm:text-xs sm:tracking-[0.16em]">{project.category}</span>
                      </div>
                      <h3 id={`projeto-${project.slug}`} className="mt-5 text-2xl font-semibold sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 leading-relaxed text-silver/80">{project.description}</p>
                      <ul className="mt-7 space-y-3">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-3 text-sm text-silver">
                            <span className="flex size-5 items-center justify-center rounded-full bg-electric/15">
                              <Check className="size-3 text-electric-soft" aria-hidden />
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tecnologias e canais">
                        {project.stack.map((s) => (
                          <li key={s} className="rounded-full border border-silver/10 px-3 py-1 font-mono text-[0.7rem] text-muted">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-dashed border-silver/15 p-8 text-center sm:flex-row sm:text-left">
          <p className="text-lg text-snow">
            Tem um desafio parecido? <span className="text-muted">Vamos conversar sobre o seu projeto.</span>
          </p>
          <a href="#contato" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-electric-soft transition-colors hover:text-snow">
            Solicitar orçamento <ArrowRight className="size-4" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
