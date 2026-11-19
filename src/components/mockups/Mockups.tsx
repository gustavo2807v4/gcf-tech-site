import type { ReactNode } from "react";
import { ShoppingBag, Search, Sparkles, Wand2, Clock, Send, CheckCheck, LayoutDashboard, Package, ShoppingCart } from "lucide-react";

/* ---------- Primitivos ---------- */

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full bg-silver/15 ${className}`} style={{ width: w }} />;
}

export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-silver/12 bg-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.02)]">
      <div className="flex items-center gap-3 border-b border-silver/[0.08] bg-graphite/70 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-silver/20" />
          <span className="size-2.5 rounded-full bg-silver/20" />
          <span className="size-2.5 rounded-full bg-silver/20" />
        </div>
        <div className="flex-1 truncate rounded-md bg-ink/70 px-3 py-1 text-center font-mono text-[0.65rem] text-muted">{url}</div>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[2rem] border border-silver/15 bg-graphite p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.95)] ${className}`}>
      <div className="relative overflow-hidden rounded-[1.6rem] bg-ink">
        <div className="absolute top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-graphite" />
        {children}
      </div>
    </div>
  );
}

/* ---------- 1. Loja virtual ---------- */

export function StoreMockup() {
  return (
    <div className="relative">
      <BrowserFrame url="loja / catálogo">
        <div className="flex items-center justify-between border-b border-silver/[0.06] px-5 py-3">
          <div className="flex items-center gap-2 text-snow">
            <ShoppingBag className="size-4 text-electric-soft" />
            <Bar w="56px" className="bg-silver/30" />
          </div>
          <div className="hidden w-2/5 items-center gap-2 rounded-full border border-silver/10 px-3 py-1.5 sm:flex">
            <Search className="size-3 text-muted" />
            <Bar w="60%" />
          </div>
          <div className="relative">
            <ShoppingCart className="size-4 text-silver" />
            <span className="absolute -top-1.5 -right-1.5 size-2.5 rounded-full bg-electric" />
          </div>
        </div>
        <div className="grid grid-cols-[110px_1fr] gap-4 p-5 sm:grid-cols-[130px_1fr]">
          <div className="space-y-3 pt-1">
            {["72%", "56%", "84%", "64%", "48%"].map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className={`size-2.5 rounded-sm border ${i === 0 ? "border-electric bg-electric" : "border-silver/25"}`} />
                <Bar w={w} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`rounded-xl border border-silver/[0.07] bg-graphite/40 p-2 ${i > 3 ? "hidden sm:block" : ""}`}>
                <div className="aspect-square rounded-lg bg-gradient-to-br from-graphite-2 to-ink" >
                  <div className="flex h-full items-center justify-center">
                    <Package className="size-5 text-silver/20" />
                  </div>
                </div>
                <Bar w="80%" className="mt-2.5" />
                <div className="mt-2 flex items-center justify-between">
                  <Bar w="40%" className="bg-electric/50" />
                  <span className="size-4 rounded-md bg-electric/20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>

      {/* painel admin sobreposto */}
      <div className="surface absolute -right-2 -bottom-8 hidden w-52 rounded-2xl p-4 backdrop-blur-xl sm:block md:-right-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-snow">
          <LayoutDashboard className="size-3.5 text-electric-soft" /> Painel admin
        </div>
        <div className="mt-3 flex h-14 items-end gap-1.5">
          {[40, 65, 50, 80, 60, 90, 72].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-electric/30 to-electric/80" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          <Bar w="90%" />
          <Bar w="65%" />
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. Gerador de anúncios ---------- */

export function AdGeneratorMockup() {
  return (
    <BrowserFrame url="gerador / novo-anúncio">
      <div className="grid gap-4 p-5 sm:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3 rounded-xl border border-silver/[0.07] bg-graphite/30 p-4">
          <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted">Dados do produto</p>
          {["Nome", "Categoria", "Diferenciais"].map((label) => (
            <div key={label}>
              <p className="mb-1.5 text-[0.65rem] text-silver/70">{label}</p>
              <div className="rounded-md border border-silver/10 bg-ink/60 px-2.5 py-2">
                <Bar w={label === "Diferenciais" ? "85%" : "60%"} />
                {label === "Diferenciais" && <Bar w="55%" className="mt-1.5" />}
              </div>
            </div>
          ))}
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-electric py-2 text-[0.7rem] font-semibold text-white">
            <Wand2 className="size-3.5" /> Gerar anúncios
          </div>
        </div>

        <div className="space-y-3">
          <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-electric-soft">
            <Sparkles className="size-3" /> Variações geradas
          </p>
          {["A", "B", "C"].map((v, i) => (
            <div
              key={v}
              className={`rounded-xl border p-3 ${i === 0 ? "border-electric/40 bg-electric/[0.07]" : "border-silver/[0.07] bg-graphite/30"}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[0.65rem] font-semibold text-snow">Variação {v}</span>
                <span className={`size-3 rounded-full border ${i === 0 ? "border-electric bg-electric" : "border-silver/30"}`} />
              </div>
              <Bar w="88%" className="mt-2.5 bg-silver/25" />
              <Bar w="70%" className="mt-1.5" />
              <Bar w="45%" className="mt-1.5" />
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ---------- 3. Robô de ofertas ---------- */

export function OffersBotMockup() {
  return (
    <div className="relative flex items-center justify-center gap-4 sm:gap-6">
      {/* fila do robô */}
      <div className="surface hidden w-56 rounded-2xl p-4 sm:block">
        <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
          <Clock className="size-3" /> Fila de publicação
        </p>
        <ul className="mt-3 space-y-2.5">
          {[
            { src: "Shopee", state: "Publicada" },
            { src: "Mercado Livre", state: "Publicada" },
            { src: "Shopee", state: "Agendada" },
            { src: "Mercado Livre", state: "Coletando" },
          ].map((o, i) => (
            <li key={i} className="flex items-center gap-2.5 rounded-lg border border-silver/[0.06] bg-ink/50 p-2">
              <span className="size-7 shrink-0 rounded-md bg-gradient-to-br from-graphite-2 to-ink ring-1 ring-silver/10" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.65rem] font-semibold text-snow">{o.src}</span>
                <span className={`block text-[0.6rem] ${o.state === "Publicada" ? "text-electric-soft" : "text-muted"}`}>{o.state}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <PhoneFrame className="w-[210px] shrink-0">
        <div className="px-3 pt-9 pb-4">
          <div className="flex items-center gap-2 border-b border-silver/[0.07] pb-3">
            <span className="flex size-7 items-center justify-center rounded-full bg-electric/20">
              <Send className="size-3.5 text-electric-soft" />
            </span>
            <div>
              <p className="text-[0.65rem] font-semibold text-snow">Canal de ofertas</p>
              <p className="text-[0.55rem] text-electric-soft">publicação automática</p>
            </div>
          </div>
          <div className="mt-3 space-y-2.5">
            {[0, 1].map((i) => (
              <div key={i} className="rounded-xl rounded-tl-sm border border-silver/[0.07] bg-graphite/60 p-2">
                <div className="aspect-[16/9] rounded-lg bg-gradient-to-br from-graphite-2 to-ink" />
                <Bar w="85%" className="mt-2 bg-silver/25" />
                <Bar w="50%" className="mt-1.5 bg-electric/50" />
                <div className="mt-2 flex items-center justify-between">
                  <span className="rounded-md bg-electric px-2 py-0.5 text-[0.55rem] font-semibold text-white">Ver oferta</span>
                  <CheckCheck className="size-3 text-electric-soft" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
