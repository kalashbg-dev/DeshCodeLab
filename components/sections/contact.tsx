'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LINK } from '@/components/ui/link-class';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm } from '@/app/actions/contact';
import { CONTACT_EMAIL } from '@/lib/utils';

type FormError = { path: string; message: string };

const EMPTY = { name: '', email: '', subject: '', message: '' };
type Field = keyof typeof EMPTY;

// The server action answers in English; each field has a single rule, so its path picks the translation.
const fields: Record<Field, { label: { en: string; es: string }; placeholder: { en: string; es: string }; error: { en: string; es: string } }> = {
  name: {
    label: { en: 'Name', es: 'Nombre' },
    placeholder: { en: 'Your name', es: 'Tu nombre' },
    error: { en: 'Name is required', es: 'El nombre es obligatorio' },
  },
  email: {
    label: { en: 'Email', es: 'Email' },
    placeholder: { en: 'your@email.com', es: 'tu@email.com' },
    error: { en: 'Invalid email address', es: 'La dirección de email no es válida' },
  },
  subject: {
    label: { en: 'Subject', es: 'Asunto' },
    placeholder: { en: 'How can I help you?', es: '¿En qué puedo ayudarte?' },
    error: { en: 'Subject is required', es: 'El asunto es obligatorio' },
  },
  message: {
    label: { en: 'Message', es: 'Mensaje' },
    placeholder: { en: 'Tell me about your project...', es: 'Cuéntame sobre tu proyecto...' },
    error: { en: 'Message is required', es: 'El mensaje es obligatorio' },
  },
};

export default function Contact() {
  const { language } = useLanguage();
  const es = language === 'es';
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState<FormError[]>([]);
  const [pending, setPending] = useState(false);

  // Focusing the first invalid field makes screen readers read its error.
  useEffect(() => {
    if (errors.length) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fail = (description: string, fieldErrors: FormError[] = []) => {
    setErrors(fieldErrors);
    toast({ title: 'Error', description, variant: 'destructive' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setErrors([]);
    const data = new FormData(e.currentTarget);
    const genericError = es ? `Error al enviar el mensaje. Escríbeme a ${CONTACT_EMAIL}` : `Error sending message. Email me at ${CONTACT_EMAIL}`;

    try {
      const result = await submitContactForm({ message: '' }, data);
      if (!result.success) {
        fail(genericError, result.errors);
        return;
      }
      setFormData(EMPTY);
      toast({ title: es ? '¡Mensaje enviado!' : 'Message sent!' });
    } catch {
      fail(genericError);
    } finally {
      setPending(false);
    }
  };

  const field = (name: Field, props: { type?: string; autoComplete: string }) => {
    const invalid = errors.some((error) => error.path === name);
    const shared = {
      id: name,
      name,
      value: formData[name],
      onChange: handleChange,
      placeholder: fields[name].placeholder[language],
      autoComplete: props.autoComplete,
      'aria-required': true,
      'aria-invalid': invalid,
      'aria-describedby': invalid ? `${name}-error` : undefined,
      className: invalid ? 'border-destructive' : undefined,
    };
    return (
      <div>
        <Label htmlFor={name} className="mb-2 block">
          {fields[name].label[language]} *
        </Label>
        {name === 'message' ? <Textarea rows={5} {...shared} /> : <Input type={props.type} {...shared} />}
        {invalid && (
          <p id={`${name}-error`} className="mt-1 text-sm text-destructive">
            {fields[name].error[language]}
          </p>
        )}
      </div>
    );
  };

  const phone = process.env.NEXT_PUBLIC_PHONE;

  return (
    <div className="container grid gap-y-4 py-16 md:grid-cols-12 md:gap-x-6 lg:py-24">
      <div className="md:col-span-10 md:col-start-3">
        <h2 className="text-[2.75rem] font-bold leading-[1.05]">{es ? 'Contacto' : 'Contact Me'}</h2>
        <p className="mt-4 max-w-[65ch] text-xl leading-normal">
          {es ? 'Escríbeme por correo o WhatsApp para iniciar tu proyecto.' : 'Email or WhatsApp me to start your project.'}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="border-t border-border pt-6">
            <h3 className="text-xl font-bold">{es ? 'Información de Contacto' : 'Contact Information'}</h3>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-sm text-muted-foreground">Email</dt>
                <dd className="break-all">
                  <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              {phone && (
                <div>
                  <dt className="text-sm text-muted-foreground">{es ? 'Teléfono' : 'Phone'}</dt>
                  <dd>
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className={LINK}>
                      {phone}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-muted-foreground">{es ? 'Ubicación' : 'Location'}</dt>
                <dd>Barahona, DR</dd>
              </div>
            </dl>

            <h3 className="mt-10 text-xl font-bold">{es ? '¿Por qué trabajar conmigo?' : 'Why work with me?'}</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {(es
                ? ['Respuesta rápida en 24 horas', 'Comunicación clara y constante', 'Soluciones personalizadas', 'Soporte post-entrega']
                : ['Quick response within 24 hours', 'Clear and constant communication', 'Customized solutions', 'Post-delivery support']
              ).map((item) => (
                <li key={item} className="py-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <form id="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6 border-t border-border pt-6">
            <div className="grid gap-6 md:grid-cols-2 md:gap-4">
              {field('name', { type: 'text', autoComplete: 'name' })}
              {field('email', { type: 'email', autoComplete: 'email' })}
            </div>
            {field('subject', { type: 'text', autoComplete: 'off' })}
            {field('message', { autoComplete: 'off' })}
            <Button type="submit" size="lg" disabled={pending}>
              {pending ? (es ? 'Enviando...' : 'Sending...') : es ? 'Enviar Mensaje' : 'Send Message'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
