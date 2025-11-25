import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KeyFeatures } from './components/KeyFeatures';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { About } from './components/About';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check system preference on mount
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden bg-white dark:bg-slate-950 transition-colors duration-300 relative font-sans selection:bg-accent-400/30 selection:text-accent-500">
      
      {/* New Premium Global Background - Subtle Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-slate-50 dark:bg-slate-950">
         <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-200 via-transparent to-transparent dark:from-green-900 dark:via-transparent dark:to-transparent"></div>
         <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-200 via-transparent to-transparent dark:from-accent-900 dark:via-transparent dark:to-transparent"></div>
         
         {/* Subtle Grid Pattern Overlay */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10">
        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <main className="flex-grow">
          <Hero />
          <KeyFeatures />
          <Features />
          <Pricing />
          <About />
          <Testimonials />
          <CTA />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;