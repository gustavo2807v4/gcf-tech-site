import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Analytics } from "@/components/Analytics";
import { CursorGlow } from "@/components/ui/CursorGlow";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["400", "500", "600", "700"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = "GCF Tech | Sites, sistemas, IA e automação para empresas";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: "%s | GCF Tech" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "desenvolvimento de sites",
    "landing page",
    "sistemas personalizados",
    "inteligência artificial para empresas",
    "agentes inteligentes",
    "automação de processos",
    "integração de sistemas",
    "GCF Tech",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#05070B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`no-js ${sora.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Habilita animações de entrada apenas quando há JavaScript */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.replace('no-js','js')" }} />
      </head>
      <body className="min-h-dvh bg-ink">
        <CursorGlow />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
