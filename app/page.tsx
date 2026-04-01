import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Problem } from "@/components/landing/problem";
import { Solution } from "@/components/landing/solution";
import { Benefits } from "@/components/landing/benefits";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { Testimonials } from "@/components/landing/testimonials";
import { CTA } from "@/components/landing/cta";
import { FAQ } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { WhatsAppButton } from "@/components/landing/whatsapp-button";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <section id="beneficios">
          <Benefits />
        </section>
        <section id="como-funciona">
          <HowItWorks />
        </section>
        <section id="caracteristicas">
          <Features />
        </section>
        <section id="testimonios">
          <Testimonials />
        </section>
        <CTA />
        <section id="faq">
          <FAQ />
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
