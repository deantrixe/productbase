import { Articles } from "@/components/Articles";
import { CaseFlowProvider } from "@/components/CaseFlowProvider";
import { CTA } from "@/components/CTA";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <CaseFlowProvider>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Articles />
        <HowItWorks />
        <Features />
        <CTA />
      </main>
      <Footer />
    </CaseFlowProvider>
  );
}
