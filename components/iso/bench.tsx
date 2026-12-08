'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/context/language-context';
import './iso.css';

// Features and titles mirror components/sections/services.tsx.
const STATIONS = [
  {
    id: 'data',
    role: { en: 'Data Analyst', es: 'Analista de Datos' },
    service: { en: 'Dashboards & Data', es: 'Dashboards y Datos' },
    features: ['Python', 'Power BI', 'Data Analysis', 'SQL'],
  },
  {
    id: 'web',
    role: { en: 'Web Developer', es: 'Desarrollador Web' },
    service: { en: 'Web Development', es: 'Desarrollo Web' },
    features: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'seo',
    role: { en: 'SEO Optimization', es: 'Optimización SEO' },
    service: { en: 'WordPress & SEO', es: 'WordPress y SEO' },
    features: ['WordPress', 'SEO', 'WPO', 'Speed Optimization'],
  },
] as const;

export const ROLES = STATIONS.map((station) => station.role);

export default function Bench({ art, width, height }: { art: ReactNode; width: number; height: number }) {
  const { language } = useLanguage();
  const [selected, setSelected] = useState<string>(STATIONS[0].id);
  const station = STATIONS.find((s) => s.id === selected) ?? STATIONS[0];
  const es = language === 'es';

  return (
    <figure className="border border-border bg-card p-4" data-selected={selected}>
      <figcaption className="font-mono text-sm text-muted-foreground">
        Fig. 1 · {es ? 'Banco de datos a web' : 'Data-to-web bench'}
      </figcaption>

      <svg
        className="iso-svg my-4 lg:max-h-56"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby="fig1-title fig1-desc"
        // Pointer shortcut only; the radios below are the keyboard path.
        onClick={(event) => {
          const hit = (event.target as Element).closest('[data-station]');
          if (hit) setSelected(hit.getAttribute('data-station')!);
        }}
      >
        <title id="fig1-title">{es ? 'Banco de datos a web' : 'Data-to-web bench'}</title>
        <desc id="fig1-desc">
          {es
            ? 'Tres estaciones sobre una base, unidas por una bandeja: bloques de filas, un bloque de procesamiento y una página.'
            : 'Three stations on a base plate joined by a tray: row blocks, a processing block and a page slab.'}
        </desc>
        {art}
      </svg>

      <div className="flex flex-wrap gap-x-6 gap-y-2" role="radiogroup" aria-label={es ? 'Estación' : 'Station'}>
        {STATIONS.map((s) => (
          <label key={s.id} className="cursor-pointer">
            <input
              type="radio"
              name="bench-station"
              value={s.id}
              checked={selected === s.id}
              onChange={() => setSelected(s.id)}
              className="peer sr-only"
            />
            <span className="block border-b-2 border-transparent py-1 text-muted-foreground peer-checked:border-primary peer-checked:text-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              {s.role[language]}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-4 border-t border-border pt-4" aria-live="polite">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-sm">
          {station.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <a
          href={`#service-${station.id}`}
          className="mt-4 inline-block underline underline-offset-4 hover:decoration-primary hover:decoration-2"
        >
          {station.service[language]}
        </a>
      </div>
    </figure>
  );
}
