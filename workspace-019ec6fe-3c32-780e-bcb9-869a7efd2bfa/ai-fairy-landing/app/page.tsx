import ScrollRefresh from "@/components/ScrollRefresh";
import FloatingNav from "@/components/FloatingNav";
import StatsSection from "@/components/StatsSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HorizontalScroll from "@/components/HorizontalScroll";
import BookOfKnowledge from "@/components/BookOfKnowledge";
import AIInstruments from "@/components/AIInstruments";

export default function Home() {
  return (
    <ScrollRefresh>
      <FloatingNav />
      <main className="relative w-full">
        <Hero />
        <HorizontalScroll />
        <BookOfKnowledge />
        <AIInstruments />
        <StatsSection />
        <FinalCTA />
        <Footer />
      </main>
    </ScrollRefresh>
  );
}
