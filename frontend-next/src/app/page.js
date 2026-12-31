import ParticleBg from "@/components/ParticleBg";
import BreakingBar from "@/components/BreakingBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import TeamSection from "@/components/TeamSection";
import ApprovalSection from "@/components/ApprovalSection";
import Footer from "@/components/Footer";
import ScrollTop from "@/components/ScrollTop";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ParticleBg />
      <BreakingBar />
      <Header />
      <main>
        <Hero />
        <NewsSection />
        <TeamSection />
        <ApprovalSection />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
