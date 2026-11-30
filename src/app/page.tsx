import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Solutions } from "@/components/sections/Solutions";
import { Differentials } from "@/components/sections/Differentials";
import { Projects } from "@/components/sections/Projects";
import { SocialProof } from "@/components/sections/SocialProof";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";

export default function HomePage() {
  const { email, instagram } = siteConfig.contact;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/gcf-tech-logo-full.png`,
    ...(email ? { email } : {}),
    ...(instagram ? { sameAs: [instagram] } : {}),
    makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.summary } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Solutions />
        <Differentials />
        <Projects />
        <SocialProof />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
