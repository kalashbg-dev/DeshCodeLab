'use client';

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';

export default function WhatsAppButton() {
  const { language } = useLanguage();
  const es = language === 'es';
  const [isVisible, setIsVisible] = useState(false);

  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP;
  const message = es ? '¡Hola! Estoy interesado en tus servicios.' : "Hello! I'm interested in your services.";

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 duration-200 animate-in fade-in-0 motion-reduce:animate-none">
      <Button
        size="icon"
        className="peer h-14 w-14 rounded-lg [&_svg]:size-6"
        onClick={() => window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')}
        aria-label={es ? 'Contactar por WhatsApp' : 'Contact via WhatsApp'}
      >
        <MessageCircle aria-hidden="true" />
      </Button>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full right-0 mb-2 hidden whitespace-nowrap rounded-lg border border-border bg-popover px-4 py-2 text-popover-foreground peer-hover:block peer-focus-visible:block"
      >
        {es ? 'Chatea conmigo' : 'Chat with me'}
      </span>
    </div>
  );
}
