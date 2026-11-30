import { ArrowRight, Globe, Bot, Database, Send, Check, Loader2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { specialistHref } from "@/config/site";

const pipeline = [
  { icon: Globe, label: "Site", detail: "Pedido recebido pelo formulário", status: "done" },
  { icon: Bot, label: "Agente de IA", detail: "Classifica e prepara a resposta", status: "done" },
  { icon: Database, label: "Sistema", detail: "Registra no painel de gestão", status: "running" },
  { icon: Send, label: "Integração", detail: "Notifica a equipe e o cliente", status: "queued" },
] as const;

export function Hero() {
  const specialist = specialistHref();

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      {/* Fundo: grade técnica + iluminação discreta */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-electric/[0.13] blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-electric/[0.08] blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="container-site grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-silver/12 bg-white/[0.03] py-1.5 pr-4 pl-1.5 text-xs font-medium text-silver backdrop-blur">
            <span className="rounded-full bg-electric/15 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-electric-soft">GCF Tech</span>
            Para pequenos e médios negócios
          </p>

          {/*
            Título aplicado: foco no resultado (atender, organizar, vender).
            Alternativas para testar (troque o conteúdo do <h1> e do parágrafo abaixo):

            B — destaca o diferencial de vendas:
              H1:  "Tecnologia feita por quem já esteve do lado da [venda.]"
              Sub: "Antes de programar, eu vendia. Por isso cada site, sistema e automação da GCF Tech
                    é pensado para o seu comércio ou serviço atender melhor e fechar mais negócios."

            C — foco no dia a dia do dono:
              H1:  "Menos tarefa manual. Mais tempo para [vender.]"
              Sub: "Agentes de IA que respondem seus clientes, sistemas que organizam a operação e sites
                    que trazem pedidos — feitos para pequenos e médios negócios por quem entende de venda."

            ([palavra] = trecho em azul, com className "text-electric-gradient whitespace-nowrap")
          */}
          <h1 id="hero-title" className="mt-7 text-[2.45rem] leading-[1.06] font-semibold sm:text-6xl lg:text-[3.6rem] xl:text-[3.9rem]">
            <span className="text-metal">Seu negócio atendendo rápido, organizado e </span>
            <span className="text-electric-gradient whitespace-nowrap">vendendo mais.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-silver/85 sm:text-xl">
            Sites, sistemas, agentes de IA e automações para comércios e prestadores de serviço — feitos por quem veio das vendas
            diretas e sabe o que faz um cliente fechar negócio.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#solucoes" size="lg">
              Conheça nossas soluções
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
            <ButtonLink href={specialist.href} external={specialist.external} variant="secondary" size="lg">
              {specialist.external && <WhatsAppIcon className="size-4 text-electric-soft" />}
              {specialist.external ? "Testar o atendimento com IA" : "Fale com um especialista"}
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted" aria-label="Áreas de atuação">
            {["Sites e plataformas", "Sistemas sob medida", "IA e agentes", "Automações e integrações"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-electric" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

/** Composição ilustrativa: um fluxo conectando site, IA, sistema e integrações. */
function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[520px] lg:mr-0">
      <div className="absolute -inset-8 rounded-[2.5rem] bg-electric/[0.06] blur-3xl" />

      {/* Painel principal */}
      <div className="surface relative overflow-hidden rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-silver/[0.08] pb-4">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-silver/20" />
            <span className="size-2.5 rounded-full bg-silver/20" />
            <span className="size-2.5 rounded-full bg-silver/20" />
          </div>
          <p className="font-mono text-[0.7rem] text-muted">fluxo / novo-pedido</p>
          <span className="flex items-center gap-1.5 rounded-full bg-electric/12 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-electric-soft">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-electric" />
            Ativo
          </span>
        </div>

        <ol className="relative mt-5 space-y-3">
          {/* Linha de conexão animada */}
          <svg className="absolute top-6 bottom-6 left-[1.6rem] h-[calc(100%-3rem)] w-px overflow-visible" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="0" y2="100%" stroke="rgb(199 204 213 / 0.12)" strokeWidth="1" />
            <line x1="0" y1="0" x2="0" y2="66%" stroke="#087bfa" strokeWidth="1.5" strokeDasharray="4 8" className="animate-flow" />
          </svg>

          {pipeline.map(({ icon: Icon, label, detail, status }) => (
            <li
              key={label}
              className={`relative flex items-center gap-4 rounded-2xl border p-3 pr-4 transition-colors ${
                status === "running" ? "border-electric/40 bg-electric/[0.07]" : "border-silver/[0.07] bg-ink/40"
              }`}
            >
              <span
                className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl border ${
                  status === "queued" ? "border-silver/10 bg-graphite text-muted" : "border-electric/30 bg-graphite text-electric-soft"
                }`}
              >
                <Icon className="size-[1.1rem]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-snow">{label}</span>
                <span className="block truncate text-xs text-muted">{detail}</span>
              </span>
              {status === "done" && <Check className="size-4 shrink-0 text-electric-soft" />}
              {status === "running" && <Loader2 className="size-4 shrink-0 animate-spin text-electric-soft [animation-duration:2s]" />}
              {status === "queued" && <span className="size-2 shrink-0 rounded-full border border-silver/30" />}
            </li>
          ))}
        </ol>

        <div className="mt-5 rounded-2xl border border-silver/[0.07] bg-ink/60 p-4 font-mono text-[0.7rem] leading-relaxed sm:text-xs">
          <p className="text-muted">
            <span className="text-electric-soft">→</span> evento <span className="text-snow">pedido.criado</span>
          </p>
          <p className="text-muted">
            <span className="text-electric-soft">→</span> agente.classificar(<span className="text-silver">&quot;orçamento&quot;</span>)
          </p>
          <p className="text-muted">
            <span className="text-electric-soft">→</span> sistema.registrar() <span className="animate-pulse-soft text-snow">▍</span>
          </p>
        </div>
      </div>

      {/* Chips flutuantes */}
      <div className="surface absolute -top-5 -left-3 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs text-silver backdrop-blur-md sm:flex lg:-left-10">
        <span className="flex size-6 items-center justify-center rounded-md bg-electric/15 font-mono text-[0.65rem] text-electric-soft">API</span>
        Integrações conectadas
      </div>
      <div className="surface absolute -right-3 -bottom-5 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs text-silver backdrop-blur-md sm:flex lg:-right-6">
        <Bot className="size-4 text-electric-soft" />
        Automação em execução
      </div>
    </div>
  );
}
