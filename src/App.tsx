import { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Quote from './components/Quote';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-bg text-fg selection:bg-accent selection:text-bg">
      <CustomCursor />
      
      {/* Navigation - Minimalist */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-12 flex justify-between items-center mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto">
          <a href="/" className="text-xl font-display font-bold tracking-tighter uppercase">KS.</a>
        </div>
        <div className="pointer-events-auto flex gap-8">
          <a href="#projects" className="text-[10px] uppercase tracking-widest font-bold hover:text-accent transition-colors">Works</a>
          <a href="#contact" className="text-[10px] uppercase tracking-widest font-bold hover:text-accent transition-colors">Contact</a>
        </div>
      </nav>

      <Hero />
      
      <div id="projects">
        <Projects />
      </div>
      
      <Quote />
      
      <div id="contact">
        <Contact />
      </div>

      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </main>
  );
}
