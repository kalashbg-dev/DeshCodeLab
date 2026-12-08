'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import Bench, { ROLES } from '@/components/iso/bench';
import { BENCH_VIEW } from '@/components/iso/bench-view';
import { CONTACT_EMAIL } from '@/lib/utils';

const LINK = 'underline underline-offset-4 py-1 hover:decoration-primary hover:decoration-2';

export default function Hero({ bench }: { bench: ReactNode }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const whatsappMessage = es ? '¡Hola! Me gustaría más información.' : 'Hello! I would like more information.';
  const cvUrl = es ? '/assets/ES_CV_Kalashnikov_Bello_FS.pdf' : '/assets/EN_CV_Kalashnikov_Bello_FS.pdf';

  return (
    <section id="hero" className="pb-16 pt-24 lg:pb-24 lg:pt-24" aria-labelledby="hero-title">
      <div className="container grid gap-y-10 md:grid-cols-12 md:gap-x-6 lg:grid-rows-[auto_auto_1fr]">
        <div className="md:col-span-10 md:col-start-3 md:row-start-1 lg:col-span-5 lg:col-start-3">
          <p className="mb-4 text-xl leading-normal">{es ? '¡Hola! Soy' : "Hello! I'm"}</p>
          <h1 id="hero-title" className="text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.95] tracking-[-0.03em] lg:text-[clamp(3.5rem,6.3vw,6rem)]">
            Kalashnikov
            <br />
            Bello
          </h1>
        </div>

        <ul
          className="space-y-2 text-sm text-muted-foreground md:col-span-2 md:col-start-1 md:row-span-4 md:row-start-1 md:border-r md:border-primary md:pr-4 lg:row-span-3 lg:row-start-1"
          aria-label={es ? 'Especialidades' : 'Roles'}
        >
          {ROLES.map((role) => (
            <li key={role.en}>{role[language]}</li>
          ))}
        </ul>

        <div className="md:col-span-10 md:col-start-3 md:row-start-2 lg:col-span-5 lg:col-start-3">
          <p className="max-w-[65ch] text-xl leading-normal">
            {es
              ? 'Desarrollo web y análisis de datos enfocados en el rendimiento y la conversión.'
              : 'Web development and data analysis focused on performance and conversion.'}
          </p>
          <Button
            size="lg"
            className="mt-6"
            onClick={() => {
              const url = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;
              window.open(url, '_blank');
            }}
          >
            {es ? 'Contactar por WhatsApp' : 'Contact via WhatsApp'}
          </Button>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2" aria-label={es ? 'Enlaces' : 'Links'}>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                {es ? 'Enviar Email' : 'Send Email'}
              </a>
            </li>
            <li>
              <a href={cvUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                CV (PDF)
              </a>
            </li>
            <li>
              <a
                href={process.env.NEXT_PUBLIC_GITHUB || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
                aria-label={es ? 'Visitar perfil de GitHub' : 'Visit GitHub profile'}
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={process.env.NEXT_PUBLIC_LINKEDIN || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
                aria-label={es ? 'Visitar perfil de LinkedIn' : 'Visit LinkedIn profile'}
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-10 md:col-start-3 md:row-start-3 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1">
          <Bench art={bench} {...BENCH_VIEW} />
        </div>

        <figure className="w-60 md:col-span-10 md:col-start-3 md:row-start-4 lg:col-span-5 lg:col-start-3 lg:row-start-3">
          <div className="border border-border bg-card p-2">
            <Image
              src="/profile.webp"
              alt={
                es
                  ? 'Kalashnikov Bello - Desarrollador FullStack y Analista de Datos'
                  : 'Kalashnikov Bello - FullStack Developer and Data Analyst'
              }
              width={222}
              height={278}
              priority
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            <span className="font-mono">{es ? 'Lámina 1' : 'Plate 1'}</span>
            <br />
            Kalashnikov Bello, Barahona, DR
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
