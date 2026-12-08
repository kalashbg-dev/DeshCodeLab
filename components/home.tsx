'use client';

import type { ReactNode } from 'react';

// Importaciones estáticas: con lazy() las secciones hidrataban después del cambio
// de idioma y no coincidían con el HTML del servidor.
import Hero from '@/components/sections/hero';
import Navbar from '@/components/navigation/navbar';
import About from '@/components/sections/about';
import Portfolio from '@/components/sections/portfolio';
import Services from '@/components/sections/services';
import Testimonials from '@/components/sections/testimonials';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import type { ServiceId } from '@/lib/services';

export default function Home({
  bench,
  figures,
  revised,
}: {
  bench: ReactNode;
  figures: Record<ServiceId, ReactNode>;
  revised: string;
}) {
  return (
    <div className="relative flex flex-col min-h-full">
      <div
        className="relative flex-1 flex flex-col w-full overflow-x-hidden"
      >
        {/* Navegación - Carga inmediata */}
        <Navbar />

        {/* Hero - Carga inmediata */}
        <Hero bench={bench} />

        {/* Secciones de la página */}
        <section id="about">
          <About />
        </section>

        <section id="portfolio">
          <Portfolio />
        </section>

        <section id="services">
          <Services art={figures} />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <Footer revised={revised} />
      </div>
    </div>
  );
}
