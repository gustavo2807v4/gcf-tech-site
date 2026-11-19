import { Target, Puzzle, GitBranch } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  { icon: Target, title: "Seus objetivos", text: "O ponto de partida é onde a empresa quer chegar — não a ferramenta da moda." },
  { icon: Puzzle, title: "Seus desafios", text: "Entendemos os gargalos reais da operação antes de propor qualquer solução." },
  { icon: GitBranch, title: "Seus processos", text: "A tecnologia se adapta à forma como sua equipe trabalha, e não o contrário." },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-electric-soft">
              <span aria-hidden className="h-px w-8 bg-electric" />
              Sobre a GCF Tech
            </p>
            <h2 id="sobre-title" className="text-3xl leading-[1.12] font-semibold sm:text-4xl lg:text-[2.75rem]">
              A tecnologia certa pode transformar a forma como sua empresa trabalha.
            </h2>
          </Reveal>

          <Reveal delay={120} className="space-y-5 text-base leading-relaxed text-silver/80 sm:text-lg lg:col-span-5 lg:col-start-8 lg:pt-10">
            <p>
              A GCF Tech é uma empresa de tecnologia que atua como parceira de negócios que querem evoluir. Desenvolvemos soluções digitais completas —
              de sites e sistemas a automações e inteligência artificial — para pequenos negócios, comércios, prestadores de serviços e empresas de médio porte.
            </p>
            <p className="text-muted">
              Cada empresa tem uma realidade diferente. Por isso, nada sai de um pacote pronto: cada projeto é pensado a partir do contexto do seu negócio.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-silver/[0.08] bg-silver/[0.08] sm:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90} className="group bg-ink p-7 transition-colors duration-500 hover:bg-graphite/40 sm:p-8">
              <Icon className="size-6 text-electric-soft" aria-hidden />
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
