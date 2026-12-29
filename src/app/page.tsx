import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { Nav, Hero } from "@/components/landing/sections/hero";
import { PaymentStrip } from "@/components/landing/sections/payments";
import { Different, PowerfulFeatures } from "@/components/landing/sections/features";
import { Benefits } from "@/components/landing/sections/benefits";
import { DashboardPanel } from "@/components/landing/sections/dashboard-panel";
import { AppIntro } from "@/components/landing/sections/app-intro";
import { Integrations } from "@/components/landing/sections/integrations";
import { Branding } from "@/components/landing/sections/branding";
import { StorySection, Pricing, Faq, Cta, Footer } from "@/components/landing/sections/closing";

export default function LandingPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-clip bg-[#FAF6EE] [font-family:var(--font-hind-siliguri),var(--font-jakarta),ui-sans-serif,system-ui,sans-serif]">
      <ScrollReveal />
      <Nav />
      <Hero />
      <PaymentStrip />
      <Different />
      <PowerfulFeatures />
      <Benefits />
      <DashboardPanel />
      <AppIntro />
      <Integrations />
      <Branding />
      <StorySection />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
