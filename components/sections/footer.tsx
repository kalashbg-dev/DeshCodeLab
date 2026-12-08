'use client';

import { useLanguage } from '@/context/language-context';
import { LINK } from '@/components/ui/link-class';
import { CONTACT_EMAIL } from '@/lib/utils';

const quickLinks = [
  { href: '#about', label: { en: 'About', es: 'Acerca' } },
  { href: '#portfolio', label: { en: 'Portfolio', es: 'Portafolio' } },
  { href: '#services', label: { en: 'Services', es: 'Servicios' } },
  { href: '#contact', label: { en: 'Contact', es: 'Contacto' } },
];

export default function Footer({ revised }: { revised: string }) {
  const { language } = useLanguage();
  const es = language === 'es';

  const socialLinks = [
    { href: process.env.NEXT_PUBLIC_GITHUB, label: 'GitHub' },
    { href: process.env.NEXT_PUBLIC_LINKEDIN, label: 'LinkedIn' },
    { href: `mailto:${CONTACT_EMAIL}`, label: 'Email' },
  ];

  return (
    // Extra bottom padding keeps the floating WhatsApp button off the last row.
    <footer className="border-t border-border pb-24 pt-16">
      <div className="container grid gap-y-10 md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-10 md:col-start-3 lg:col-span-5 lg:col-start-3">
          <p className="text-xl font-bold">DeshCode by KalashDEV</p>
          <p className="mt-2 text-muted-foreground">
            {es ? 'Analista de Datos & Desarrollador FullStack' : 'Data Analyst & FullStack Developer'}
          </p>
          <p className="mt-4 max-w-[65ch]">
            {es
              ? 'Transformando datos en insights accionables y construyendo aplicaciones web robustas que impulsan el crecimiento empresarial.'
              : 'Transforming data into actionable insights and building robust web applications that drive business growth.'}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 md:col-start-3 lg:col-span-2 lg:col-start-8">
          <h2 className="font-bold">{es ? 'Enlaces Rápidos' : 'Quick Links'}</h2>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK}>
                  {link.label[language]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6 lg:col-span-3">
          <h2 className="font-bold">{es ? 'Contacto' : 'Contact'}</h2>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd className="break-all">{CONTACT_EMAIL}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{es ? 'Ubicación' : 'Location'}</dt>
              <dd>Barahona, DR</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:col-span-10 md:col-start-3">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Kalashnikov Bello.{' '}
            {es ? 'Hecho en República Dominicana' : 'Made in the Dominican Republic'}
          </p>
          <p className="font-mono">
            {es ? 'Revisado' : 'Revised'} <time dateTime={revised}>{revised}</time>
          </p>
          <a href="#hero" className={LINK}>
            {es ? 'Volver arriba' : 'Back to top'}
          </a>
        </div>
      </div>
    </footer>
  );
}
