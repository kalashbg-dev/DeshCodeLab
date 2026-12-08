'use client';

import { useState, useEffect, useCallback, useRef, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '#about', label: { en: 'About', es: 'Acerca' } },
  { href: '#portfolio', label: { en: 'Portfolio', es: 'Portafolio' } },
  { href: '#services', label: { en: 'Services', es: 'Servicios' } },
  { href: '#testimonials', label: { en: 'Testimonials', es: 'Testimonios' } },
  { href: '#contact', label: { en: 'Contact', es: 'Contacto' } },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { language, setLanguage } = useLanguage();
  const navRef = useRef<HTMLElement>(null);
  const es = language === 'es';

  // Cerrar menú al hacer clic fuera (el ref cubre también el botón del menú)
  useOnClickOutside(navRef, () => setIsOpen(false));

  // Detectar scroll para el borde y cerrar el menú móvil
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (isOpen) setIsOpen(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  // Detectar sección activa para navegación
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navegar a sección; el CSS decide si el scroll es suave (reduced motion)
  const scrollToSection = useCallback((event: MouseEvent, href: string) => {
    const element = document.querySelector(href);
    if (element) {
      event.preventDefault();
      element.scrollIntoView();
      setIsOpen(false);
    }
  }, []);

  // Cerrar menú móvil con Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  const links = (className: string) =>
    navItems.map((item) => {
      const isActive = activeSection === item.href.substring(1);
      return (
        <a
          key={item.href}
          href={item.href}
          onClick={(e) => scrollToSection(e, item.href)}
          className={cn(
            'border-b-2 py-2 text-sm hover:text-foreground',
            isActive ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground',
            className
          )}
          aria-current={isActive ? 'page' : undefined}
          aria-label={es ? `Ir a sección ${item.label.es}` : `Go to ${item.label.en} section`}
        >
          {item.label[language]}
        </a>
      );
    });

  const controls = (
    <div className="flex items-center gap-4">
      <div className="flex items-center font-mono text-sm" role="group" aria-label={es ? 'Cambiar idioma' : 'Change language'}>
        {(['es', 'en'] as const).map((code, i) => (
          <span key={code} className="flex items-center">
            {i > 0 && <span className="text-muted-foreground" aria-hidden="true">/</span>}
            <button
              type="button"
              onClick={() => setLanguage(code)}
              aria-pressed={language === code}
              aria-label={code === 'es' ? 'Español' : 'English'}
              className="h-10 px-2 uppercase text-muted-foreground hover:text-foreground aria-pressed:text-foreground aria-pressed:underline aria-pressed:underline-offset-4"
            >
              {code}
            </button>
          </span>
        ))}
      </div>
      <ThemeToggle />
    </div>
  );

  return (
    <nav
      ref={navRef}
      className={cn('fixed inset-x-0 top-0 z-50 border-b bg-background', scrolled || isOpen ? 'border-border' : 'border-transparent')}
      aria-label={es ? 'Navegación principal' : 'Main navigation'}
    >
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, '#hero')}
          className="whitespace-nowrap text-xl font-bold"
          aria-label={es ? 'DeshCode by KalashDEV, ir al inicio' : 'DeshCode by KalashDEV, go to top'}
        >
          DeshCode by KalashDEV
        </a>

        <div className="hidden items-center gap-6 lg:flex">{links('')}</div>
        <div className="hidden lg:block">{controls}</div>

        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? (es ? 'Cerrar menú' : 'Close menu') : es ? 'Abrir menú' : 'Open menu'}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-border bg-background duration-200 animate-in fade-in-0 slide-in-from-top-2 motion-reduce:animate-none lg:hidden"
        >
          <div className="container flex flex-col items-start gap-2 py-4">
            {links('')}
            <div className="mt-2 w-full border-t border-border pt-4">{controls}</div>
          </div>
        </div>
      )}
    </nav>
  );
}
