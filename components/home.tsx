'use client';

import { useState, useRef, type ReactNode } from 'react';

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

// Componente de error boundary
const ErrorFallback = ({ error }: { error: Error }) => (
  <div className="min-h-screen flex items-center justify-center p-4">
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold text-destructive">Algo salió mal</h2>
      <p className="text-muted-foreground">{error.message}</p>
      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
      >
        Recargar página
      </button>
    </div>
  </div>
);

export default function Home({
  bench,
  figures,
  revised,
}: {
  bench: ReactNode;
  figures: Record<ServiceId, ReactNode>;
  revised: string;
}) {
  const [error] = useState<Error | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Error boundary
  if (error) {
    return <ErrorFallback error={error} />;
  }

  return (
    <div ref={containerRef} className="relative flex flex-col min-h-full">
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
