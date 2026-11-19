"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { buttonClasses } from "@/components/ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  // Estado do header ao rolar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca o link da seção visível
  useEffect(() => {
    const ids = siteConfig.nav.map((n) => n.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Menu mobile: trava o scroll e fecha com Esc
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
        scrolled || open
          ? "border-b border-silver/[0.07] bg-ink/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-electric focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>
      <div className={`container-site flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>
        <a href="#inicio" aria-label="GCF Tech — voltar ao início" className="relative flex items-center" onClick={() => setOpen(false)}>
          <Logo priority className="w-[104px] sm:w-[116px]" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-silver/[0.08] bg-white/[0.02] p-1 backdrop-blur">
            {siteConfig.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      isActive ? "bg-white/[0.06] text-snow" : "text-silver/80 hover:text-snow"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <a href="#contato" className={buttonClasses("primary", "md")}>
              Solicitar orçamento
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </span>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-silver/15 text-snow transition-colors hover:bg-white/5 lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-silver/[0.07] bg-ink/95 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Menu mobile" className="container-site flex h-full flex-col py-8">
          <ul className="flex flex-col">
            {siteConfig.nav.map((item, i) => (
              <li key={item.href} className="border-b border-silver/[0.07]">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 font-display text-2xl font-medium text-snow"
                >
                  {item.label}
                  <span className="font-sans text-xs text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#contato" onClick={() => setOpen(false)} className={buttonClasses("primary", "lg", "mt-8 w-full")}>
            Solicitar orçamento
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <p className="mt-auto pt-10 text-sm text-muted">{siteConfig.slogan}</p>
        </nav>
      </div>
    </header>
  );
}
