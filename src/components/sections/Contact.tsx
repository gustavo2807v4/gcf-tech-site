import { ArrowDown, Bot, Mail } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { ContactForm } from "./ContactForm";

const nextSteps = [
  "Você conta o que sua empresa precisa.",
  "Analisamos a solicitação e entramos em contato.",
  "Conversamos para entender o desafio e propor o caminho ideal.",
];

export function Contact() {
  const wa = whatsappLink();
  const { email, instagram } = siteConfig.contact;

  return (
    <section id="contato" aria-labelledby="cta-title" className="relative isolate overflow-hidden py-24 sm:py-32">
      {/* Iluminação de impacto */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-electric/[0.14] blur-[140px]" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,black,transparent)]" />
      </div>

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5 lg:pt-6">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-electric-soft">
            <span aria-hidden className="h-px w-8 bg-electric" />
            Vamos conversar
          </p>
          <h2 id="cta-title" className="text-4xl leading-[1.06] font-semibold sm:text-5xl lg:text-[3.4rem]">
            <span className="text-metal">Seu próximo avanço começa com uma </span>
            <span className="text-electric-gradient">ideia.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-silver/80">
            Conte para nós o que sua empresa precisa. Vamos encontrar a solução tecnológica ideal para transformar esse desafio em oportunidade.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href="#orcamento" size="lg">
              Começar um projeto
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5 lg:-rotate-90" aria-hidden />
            </ButtonLink>
            {wa && (
              <ButtonLink href={wa} external variant="secondary" size="lg">
                <WhatsAppIcon className="size-4 text-electric-soft" /> Chamar no WhatsApp
              </ButtonLink>
            )}
          </div>

          {wa && (
            <p className="mt-5 flex items-start gap-3 rounded-2xl border border-electric/20 bg-electric/[0.06] p-4 text-sm leading-relaxed text-silver">
              <Bot className="mt-0.5 size-5 shrink-0 text-electric-soft" aria-hidden />
              <span>
                No WhatsApp, quem atende é o <strong className="font-semibold text-snow">LeadZero</strong>, nosso agente de IA — o mesmo
                que a GCF instala no WhatsApp das empresas. Pode testar à vontade.
              </span>
            </p>
          )}

          <ol className="mt-12 space-y-4 border-l border-silver/10 pl-6">
            {nextSteps.map((step, i) => (
              <li key={step} className="relative text-sm text-muted">
                <span aria-hidden className="absolute top-1.5 -left-[1.69rem] size-2 rounded-full bg-electric ring-4 ring-ink" />
                <span className="mr-2 font-mono text-xs text-electric-soft">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          {(email || instagram) && (
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-silver transition-colors hover:text-snow">
                    <Mail className="size-4 text-electric-soft" aria-hidden /> {email}
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-silver transition-colors hover:text-snow">
                    <InstagramIcon className="size-4 text-electric-soft" /> Instagram
                  </a>
                </li>
              )}
            </ul>
          )}
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <ContactForm whatsappBase={wa} email={email} />
        </Reveal>
      </div>
    </section>
  );
}
