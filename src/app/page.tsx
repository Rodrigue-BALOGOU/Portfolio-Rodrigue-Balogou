'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import LabDiagram from '@/components/sections/LabDiagram';
import Timeline from '@/components/sections/Timeline';
import Activity from '@/components/sections/Activity';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-violet-500/30 transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <LabDiagram />
      <Timeline />
      <Activity />
      <Contact />
      <Footer />
    </main>
  );
}
