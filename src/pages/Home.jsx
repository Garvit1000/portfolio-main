import Header from '../components/Header';
import Hero from '../components/sections/Hero';
import Work from '../components/sections/Work';
import Experience from '../components/sections/Experience';
import About from '../components/sections/About';
import Contact from '../components/sections/Contact';
import Footer from '../components/sections/Footer';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useReveal } from '../hooks/useReveal';
import { SectionMark } from '../components/ui/SectionMark';

export default function Home() {
  useSmoothScroll();
  useReveal();
  return (
    <div className="min-h-screen bg-bg text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] chip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Work />
        <SectionMark />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
