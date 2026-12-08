'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/language-context';
import { LINK } from '@/components/ui/link-class';

const testimonials = [
  {
    id: 1,
    name: 'Albert Cuevas',
    role: { en: 'BS-Chemistry', es: 'Ingeniero Químico' },
    company: '',
    image: '/albert.webp',
    rating: 4,
    link: 'https://x.com/albertcuevas',
    content: {
      en: 'Kalashnikov has been a great help to me as a financial and business advisor, and designed the logo and graphic line for our company for my wife.',
      es: 'Kalashnikov ha sido de gran ayuda para mí como asesor y asistente de finanzas y negocios y diseñó para mi esposa el logo y línea gráfica de nuestra empresa.',
    },
  },
  {
    id: 2,
    name: 'Yesrael Rodriguez',
    role: { en: 'CEO', es: 'CEO' },
    company: 'Kairos Experience',
    image: '/yes_profile.webp',
    rating: 5,
    link: 'https://www.linkedin.com/in/yesrael-rodriguez/',
    content: {
      en: 'Working with Kalashnikov was an excellent experience. His technical knowledge and results-oriented approach enabled me to earn over $200k in my personal investments. He is redesigning my website and has been a great help to me and my business.',
      es: 'Trabajar con Kalashnikov fue una excelente experiencia. Su conocimiento técnico y enfoque orientado a resultados me permitió ganar más de $200k en mis inversiones personales. Está rediseñando mi sitio web y ha sido de gran ayuda para mí y mi negocio.',
    },
  },
  {
    id: 3,
    name: 'Nayeline Medina',
    role: { en: 'Medical Doctor & Consultant', es: 'Médico & Consultora' },
    company: 'Health Equity | Diversity and Inclusion',
    image: '/nay_profile.webp',
    rating: 4,
    link: 'https://www.linkedin.com/in/nayelinemedina/',
    content: {
      en: 'I am very happy with the service Kalash provides me, he is responsible, clear, and efficient. He has helped me optimize my consulting service with an interactive query management dashboard and is currently creating my website. Excellent professional.',
      es: 'Estoy muy contenta con el servicio que me brinda Kalash, es responsable, claro y eficiente. Me ha ayudado a optimizar mi servicio de consultoría con un dashboard interactivo de gestión de consultas y recientemente está creando mi página web. Excelente profesional.',
    },
  },
];

export default function Testimonials() {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <div className="container py-16 lg:py-24">
      <div className="grid pb-10 md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-10 md:col-start-3">
          <h2 className="max-w-[24ch] text-[2.75rem] font-bold leading-[1.05]">
            {es ? 'Lo Que Dicen Mis Clientes' : 'What My Clients Say'}
          </h2>
          <p className="mt-4 max-w-[65ch] text-xl leading-normal">
            {es
              ? 'Descubre cómo mis servicios han ayudado a empresas y profesionales a alcanzar sus objetivos'
              : 'Discover how my services have helped businesses and professionals achieve their goals'}
          </p>
        </div>
      </div>

      <ul>
        {testimonials.map((testimonial) => (
          <li key={testimonial.id}>
            <figure className="grid md:grid-cols-12 md:gap-x-6">
              <figcaption className="break-words border-t border-border pt-6 text-sm md:col-span-2 md:border-r md:border-r-primary md:pb-10 md:pr-4">
                <Image src={testimonial.image} alt="" width={48} height={48} className="h-12 w-12 border border-border object-cover" />
                <a href={testimonial.link} className={`mt-2 inline-block font-bold ${LINK}`}>
                  {testimonial.name}
                </a>
                <p className="text-muted-foreground">{testimonial.role[language]}</p>
                {testimonial.company && <p className="text-muted-foreground">{testimonial.company}</p>}
                <p className="mt-2 font-mono tabular-nums">
                  <span className="sr-only">{es ? 'Calificación: ' : 'Rating: '}</span>
                  {testimonial.rating}/5
                </p>
              </figcaption>
              <blockquote className="border-border pb-10 pt-4 md:col-span-10 md:border-t md:pt-6">
                {/* Negative indent hangs the opening quote in every browser. */}
                <p className="max-w-[65ch] pl-[0.45em] -indent-[0.45em] text-xl leading-normal">
                  &ldquo;{testimonial.content[language]}&rdquo;
                </p>
              </blockquote>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
