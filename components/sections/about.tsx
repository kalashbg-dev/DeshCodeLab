'use client';

import { useLanguage } from '@/context/language-context';

const stats = [
  { value: '10+', label: { es: 'Proyectos', en: 'Projects' } },
  { value: '15+', label: { es: 'Clientes', en: 'Clients' } },
  { value: '6+', label: { es: 'Años', en: 'Years' } },
];

export default function About() {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <div className="container grid gap-y-4 py-16 md:grid-cols-12 md:gap-x-6 lg:py-24">
      <p className="text-sm text-muted-foreground md:col-span-2 md:border-r md:border-primary md:pr-4">
        {es ? 'Acerca de Mí' : 'About Me'}
      </p>
      <div className="md:col-span-10">
        <h2 className="max-w-[24ch] text-[2.75rem] font-bold leading-[1.05]">
          {es
            ? 'Transformo datos en soluciones web de alto rendimiento.'
            : 'I transform data into high-performance web solutions.'}
        </h2>
        <h3 className="mt-10 text-[1.75rem] font-bold leading-[1.15]">
          {es ? 'Enfoque Técnico' : 'Technical Focus'}
        </h3>
        <p className="mt-4 max-w-[65ch] leading-relaxed">
          {es
            ? 'Especializado en análisis de datos y desarrollo web. Construyo soluciones escalables y dashboards orientados a resultados.'
            : 'Specialized in data analysis and web development. I build scalable solutions and results-oriented dashboards.'}
        </p>
        <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-border border-y border-border py-6">
          {stats.map((stat) => (
            // Reversed so the number reads first while dt still precedes dd.
            <div key={stat.value} className="flex flex-col-reverse justify-end px-4 first:pl-0">
              <dt className="text-sm text-muted-foreground">{stat.label[language]}</dt>
              <dd className="text-[2.75rem] font-bold leading-[1.05] tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
