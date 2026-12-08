// Single source for the services section and the Fig. 1 bench readout.
export const SERVICES = [
  {
    id: 'seo',
    title: { en: 'WordPress & SEO', es: 'WordPress y SEO' },
    description: {
      en: 'Fast, optimized WordPress sites ranking high on search engines.',
      es: 'Sitios WordPress rápidos y optimizados para posicionar alto en buscadores.',
    },
    features: ['WordPress', 'SEO', 'WPO', 'Speed Optimization'],
    figure: {
      en: 'Four stacked filter plates that a page block drops through.',
      es: 'Cuatro placas de filtro apiladas por las que cae un bloque de página.',
    },
  },
  {
    id: 'data',
    title: { en: 'Dashboards & Data', es: 'Dashboards y Datos' },
    description: {
      en: 'Interactive dashboards and data analysis to drive your business.',
      es: 'Dashboards interactivos y análisis de datos para impulsar tu negocio.',
    },
    features: ['Python', 'Power BI', 'Data Analysis', 'SQL'],
    figure: { en: 'A tray with four sample wells.', es: 'Una bandeja con cuatro pocillos de muestra.' },
  },
  {
    id: 'web',
    title: { en: 'Web Development', es: 'Desarrollo Web' },
    description: {
      en: 'Custom web applications focused on extreme performance.',
      es: 'Aplicaciones web personalizadas enfocadas en el rendimiento extremo.',
    },
    features: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    figure: { en: 'An exploded stack of four layers.', es: 'Una pila despiezada de cuatro capas.' },
  },
  {
    id: 'assistance',
    title: { en: 'Virtual Assistance', es: 'Asistencia Virtual' },
    description: {
      en: 'Technical virtual assistance for automated and optimized operations.',
      es: 'Asistencia virtual técnica para operaciones automatizadas y optimizadas.',
    },
    features: ['Automation', 'Process Optimization', 'Tech Support', 'CRM'],
    figure: { en: 'A conveyor with four stations.', es: 'Una cinta transportadora con cuatro estaciones.' },
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];
