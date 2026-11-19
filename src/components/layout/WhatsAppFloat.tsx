import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

/** Botão flutuante de WhatsApp — só aparece quando o número está configurado. */
export function WhatsAppFloat() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a GCF Tech pelo WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-electric text-white shadow-[0_12px_40px_-8px_rgb(8_123_250/0.8)] ring-1 ring-white/20 transition-transform duration-300 hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
