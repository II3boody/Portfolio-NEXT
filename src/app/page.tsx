import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Numbers from "@/components/Numbers";
import Projects from "@/components/Projects";
import Archive from "@/components/Archive";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Numbers />
        <Projects />
        <Archive />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
