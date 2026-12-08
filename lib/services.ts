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
      en: 'A search engine page: search bar, magnifying glass and stacked results, the first one raised as number 1 beside an upward arrow.',
      es: 'Una página de buscador: barra de búsqueda, lupa y resultados apilados, el primero destacado como número 1 junto a una flecha ascendente.',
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
    figure: {
      en: 'A dashboard screen with indicator tiles, a bar chart, a donut chart and a line chart.',
      es: 'Una pantalla con un dashboard: tarjetas de indicadores, gráfico de barras, gráfico de anillo y gráfico de líneas.',
    },
  },
  {
    id: 'web',
    title: { en: 'Web Development', es: 'Desarrollo Web' },
    description: {
      en: 'Custom web applications focused on extreme performance.',
      es: 'Aplicaciones web personalizadas enfocadas en el rendimiento extremo.',
    },
    features: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    figure: {
      en: 'A web page being assembled in a browser window, with an image and a button floating over their slots and a code panel beside it.',
      es: 'Una página web en construcción en un navegador, con una imagen y un botón flotando sobre sus espacios y un panel de código al lado.',
    },
  },
  {
    id: 'assistance',
    title: { en: 'Virtual Assistance', es: 'Asistencia Virtual' },
    description: {
      en: 'Technical virtual assistance for automated and optimized operations.',
      es: 'Asistencia virtual técnica para operaciones automatizadas y optimizadas.',
    },
    features: ['Automation', 'Process Optimization', 'Tech Support', 'CRM'],
    figure: {
      en: 'A support desk: a monitor with a CRM ticket pipeline, a chat bubble, a headset, a keyboard and a mug.',
      es: 'Un escritorio de soporte: monitor con un flujo de tickets de CRM, globo de chat, audífonos, teclado y taza.',
    },
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];
