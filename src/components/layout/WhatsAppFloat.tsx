"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

const DISMISS_KEY = "gcf.aviso-agente-ia";

/**
 * Botão flutuante de WhatsApp — só aparece quando o número está configurado.
 * Mostra um balão avisando que quem atende é o agente de IA (o mesmo produto que a GCF instala).
 * O visitante pode fechar o balão; a escolha fica salva no navegador dele.
 */
export function WhatsAppFloat() {
  const href = whatsappLink();
  const [showHint, setShowHint] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === "1";
    } catch {}
    if (dismissed) return;
    setShowHint(true);
    const t = setTimeout(() => setReady(true), 2500);

    // No celular o balão cobriria os botões da primeira dobra: só aparece depois dela.
    const onScroll = () => setScrolledPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // A seção de contato já tem o mesmo aviso; evita repetir e cobrir o formulário.
    const contact = document.getElementById("contato");
    const io = new IntersectionObserver(([e]) => setContactVisible(e.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
    if (contact) io.observe(contact);

    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const dismiss = () => {
    setShowHint(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  if (!href) return null;
  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-end gap-3 sm:right-6 sm:bottom-6">
      {showHint && ready && !contactVisible && (
        <div
          role="note"
          className={`${scrolledPastHero ? "" : "max-sm:hidden"} surface relative mb-1 w-[min(15.5rem,calc(100vw-6.5rem))] rounded-2xl rounded-br-md py-3 pr-8 pl-4 text-xs leading-relaxed text-silver shadow-[0_18px_50px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl`}
        >
          <a href={href} target="_blank" rel="noopener noreferrer" className="block">
            <span className="font-semibold text-snow">Atendimento feito por um agente de IA</span>, igual ao que a GCF instala no
            WhatsApp da sua empresa. <span className="text-electric-soft">Pode testar.</span>
          </a>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Fechar aviso"
            className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-snow"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp com o agente de IA da GCF Tech"
        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-electric text-white shadow-[0_12px_40px_-8px_rgb(8_123_250/0.8)] ring-1 ring-white/20 transition-transform duration-300 hover:scale-105"
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </div>
  );
}
