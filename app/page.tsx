import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WorkedWith from "@/components/WorkedWith";
import CaseStudies from "@/components/CaseStudies";
import WorkSamples from "@/components/WorkSamples";
import AiWorkflow from "@/components/AiWorkflow";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import StatCards from "@/components/StatCards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingNav from "@/components/FloatingNav";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <WorkedWith />
        <Skills />
        <CaseStudies />
        <WorkSamples />
        <AiWorkflow />
        <Experience />
        <Education />
        <StatCards />
        <Contact />
      </main>
      <Footer />
      <FloatingNav />
    </div>
  );
}
