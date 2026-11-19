import { Mail, ArrowUp } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";

export function Footer() {
  const { email, instagram } = siteConfig.contact;
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  const channels = [
    wa && { label: "WhatsApp", href: wa, icon: <WhatsAppIcon className="size-4" />, external: true },
    instagram && { label: "Instagram", href: instagram, icon: <InstagramIcon className="size-4" />, external: true },
    email && { label: email, href: `mailto:${email}`, icon: <Mail className="size-4" aria-hidden />, external: false },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode; external: boolean }[];

  return (
    <footer className="relative border-t border-silver/[0.07] bg-ink-2">
      <div aria-hidden className="accent-rule absolute inset-x-0 top-0 opacity-40" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Logo full className="w-[200px]" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">{siteConfig.shortDescription}</p>
          {channels.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Canais de contato">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-2 rounded-full border border-silver/12 px-4 py-2 text-sm text-silver transition-colors hover:border-electric/60 hover:text-snow"
                  >
                    {c.icon}
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Navegação do rodapé" className="md:col-span-3 md:col-start-7">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-snow">Navegação</h2>
          <ul className="mt-5 space-y-3">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-muted transition-colors hover:text-snow">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contato" className="text-sm text-electric-soft transition-colors hover:text-snow">
                Solicitar orçamento
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-snow">Serviços</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#solucoes" className="text-sm text-muted transition-colors hover:text-snow">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-silver/[0.07]">
        <div className="container-site flex flex-col items-start justify-between gap-4 py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="tracking-[0.18em] uppercase">{siteConfig.slogan.replace(/\.$/, "")}</p>
          <a href="#inicio" className="inline-flex items-center gap-1.5 transition-colors hover:text-snow">
            Voltar ao topo <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
