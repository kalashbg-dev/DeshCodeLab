'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useLanguage } from '@/context/language-context';
import { LINK } from '@/components/ui/link-class';
import { SERVICE_VIEW } from '@/components/iso/bench-view';
import { SERVICES, type ServiceId } from '@/lib/services';

export default function Services({ art }: { art: Record<ServiceId, ReactNode> }) {
  const { language } = useLanguage();
  const es = language === 'es';
  const listRef = useRef<HTMLUListElement>(null);

  // The page's one reveal. Only items still below the fold are hidden, so nothing depends on JS to show.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-reveal', 'in');
        observer.unobserve(target);
      }
    });
    for (const item of Array.from(listRef.current?.children ?? [])) {
      if (item.getBoundingClientRect().top < window.innerHeight) continue;
      item.setAttribute('data-reveal', 'pending');
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container grid gap-y-4 py-16 md:grid-cols-12 md:gap-x-6 lg:py-24">
      <div className="md:col-span-10 md:col-start-3">
        <h2 className="text-[2.75rem] font-bold leading-[1.05]">{es ? 'Servicios' : 'Services'}</h2>
        <p className="mt-4 max-w-[65ch] text-xl leading-normal">
          {es ? 'Soluciones técnicas precisas y enfocadas en resultados.' : 'Precise, results-focused technical solutions.'}
        </p>

        <ul ref={listRef} className="mt-10 grid gap-x-6 gap-y-10 lg:grid-cols-2">
          {SERVICES.map((service, i) => (
            <li
              key={service.id}
              id={`service-${service.id}`}
              tabIndex={0}
              className="iso-card border-t border-border pt-6"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <figure>
                <svg
                  className="iso-svg"
                  viewBox={`0 0 ${SERVICE_VIEW.width} ${SERVICE_VIEW.height}`}
                  role="img"
                  aria-labelledby={`fig${i + 2}-title fig${i + 2}-desc`}
                >
                  <title id={`fig${i + 2}-title`}>{service.title[language]}</title>
                  <desc id={`fig${i + 2}-desc`}>{service.figure[language]}</desc>
                  {art[service.id]}
                </svg>
                <figcaption className="mt-2 font-mono text-sm text-muted-foreground">Fig. {i + 2}</figcaption>
              </figure>
              <h3 className="mt-4 text-[1.75rem] font-bold leading-[1.15]">{service.title[language]}</h3>
              <p className="mt-4 max-w-[65ch] leading-relaxed">{service.description[language]}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-sm">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-border pt-6">
          <p className="max-w-[65ch] text-xl leading-normal">
            {es
              ? '¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte.'
              : "Have a project in mind? Let's talk about how I can help you."}{' '}
            <a href="#contact" className={LINK}>
              {es ? 'Iniciar Proyecto' : 'Start Project'}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
