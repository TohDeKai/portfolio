import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import ClientWork from "./components/ClientWork";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Header from "./components/Header";
import GridBackground from "./components/GridBackground";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-page"
      >
        Skip to selected work
      </a>
      <div id="top" />
      <GridBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <CaseStudies />
          <Experience />
          <ClientWork />
          <About />
        </main>
        <Contact />
      </div>
    </>
  );
}
