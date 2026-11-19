"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * Estatísticas de visitas com Umami (auto-hospedado, sem cookies).
 * Só é carregado quando NEXT_PUBLIC_UMAMI_SRC e NEXT_PUBLIC_UMAMI_WEBSITE_ID estão definidos.
 * Além das visitas, registra cliques em WhatsApp, Instagram e e-mail.
 */
const src = process.env.NEXT_PUBLIC_UMAMI_SRC;
const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

type Umami = { track: (event: string, data?: Record<string, string>) => void };

export function trackEvent(event: string, data?: Record<string, string>) {
  try {
    (window as unknown as { umami?: Umami }).umami?.track(event, data);
  } catch {
    /* estatística nunca deve quebrar o site */
  }
}

function eventForHref(href: string): string | null {
  if (href.startsWith("https://wa.me/")) return "clique-whatsapp";
  if (href.includes("instagram.com")) return "clique-instagram";
  if (href.startsWith("mailto:")) return "clique-email";
  return null;
}

export function Analytics() {
  useEffect(() => {
    if (!src || !websiteId) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const event = eventForHref(link.href);
      if (event) trackEvent(event, { local: link.closest("[id]")?.id ?? "pagina" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!src || !websiteId) return null;
  return <Script src={src} data-website-id={websiteId} data-do-not-track="true" strategy="afterInteractive" />;
}
