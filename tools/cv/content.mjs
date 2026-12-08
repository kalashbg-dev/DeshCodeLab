// Text of both CVs. Keep the two languages in step.
const job = (role, org, when, points) => ({ role, org, when, points });

const es = {
  lang: 'es',
  certificates: 'Certificados',
  role: 'Analista de Datos y Desarrollador Web Full Stack',
  sections: [
    ['Perfil', [
      'Analista de datos y desarrollador web full stack. Trabajo con Python y SQL en pipelines, modelos predictivos y tableros, y con React, Next.js, Node.js y WordPress en la web. Actualmente enseño análisis de datos y machine learning, y desarrollo un SaaS con IA para la cadena de suministro de un vendedor de Amazon.',
    ]],
    ['Experiencia', [
      job('Instructor Técnico, Análisis de Datos y ML con Python', 'Talendig SRL', 'Ago 2026 – Presente', [
        'Enseño programación en Python, ciencia de datos y modelado predictivo en la carrera de Técnico Profesional, con foco en la aplicación práctica.',
      ]),
      job('Desarrollador SaaS con IA', 'Vendedor privado de Amazon · Freelance', 'May 2026 – Presente', [
        'Desarrollo un SaaS a medida para gestionar la cadena de suministro.',
        'Integro Claude y las APIs de Amazon para automatizar el análisis de inventario y apoyar las decisiones logísticas.',
      ]),
      job('Recuperación de Infraestructura Crítica', 'KairosExperiences.com', 'Ene 2026', [
        'Recuperé el portal corporativo tras una caída crítica del servidor.',
        'Reparé registros huérfanos con SQL directamente en MySQL y eliminé errores 500 persistentes, conservando la configuración de rendimiento.',
      ]),
      job('Desarrollador Web', 'feelthehealing.org · Freelance', 'Sep 2025 – Dic 2025', [
        'Construí el sitio desde cero con WordPress y Elementor.',
        'Alcancé un PageSpeed superior a 90 con SEO técnico, imágenes WebP y carga diferida.',
      ]),
      job('Analista de Datos', 'AgroDashRD · Freelance', 'Abr 2025 – May 2025', [
        'Creé una plataforma de inteligencia agrícola con Python y Streamlit.',
        'Automaticé la ingesta de datos del sector (ETL), con un 40% menos de trabajo manual.',
        'Desplegué un modelo Random Forest de predicción de precios con más de 85% de precisión.',
      ]),
      job('Representante de Ventas y Asistente', 'Molinos del Lago SRL', 'Oct 2023 – Presente', [
        'Gestiono la logística de ventas B2B y la relación con clientes; controlo en Excel la rotación de inventario y los indicadores de venta.',
      ]),
      job('Director de Operaciones, antes Editor Jefe y Gerente de Experiencia al Cliente', 'Crypto Matatan', 'Dic 2021 – Ene 2025', [
        'Dirigí la operación diaria de la plataforma educativa y organicé los flujos de trabajo del equipo en Asana y Notion.',
        'Dirigí el contenido técnico sobre blockchain y gestioné lanzamientos de NFT de principio a fin.',
        'Creé los protocolos de soporte y la base de conocimiento, y gestioné la comunidad en Discord y Telegram.',
      ]),
      job('Tutor de Matemáticas', 'Independiente', '2018 – 2022', [
        'Enseñé álgebra y precálculo con planes de aprendizaje adaptados a cada estudiante.',
      ]),
    ]],
    ['Proyectos', [
      '<b>Hojutsu Labs Bot</b> · Bot de Telegram en Python que gestiona credenciales de forma automática e integra pagos con Stripe, PayPal y blockchain.',
      '<b>MintDev Setup</b> · Script en Bash que prepara entornos de desarrollo en Linux.',
      '<b>Currency Converter</b> · Backend en Node.js reorganizado para responder mejor y una interfaz renovada con Tailwind CSS.',
      '<b>Chatbot Demo</b> · Interfaz conversacional sobre la API de Google Gemini.',
    ]],
    ['Habilidades', [
      '<b>Datos y ML</b> · Python (Pandas, NumPy), Scikit-learn, TensorFlow, PyTorch, Keras, EDA, web scraping, Streamlit, Power BI, Tableau, Excel',
      '<b>Web</b> · JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB, Tailwind CSS, Material UI, HTML5, WordPress, Elementor, SEO técnico',
      '<b>Bases de datos y herramientas</b> · MySQL, PostgreSQL, Git, GitHub, Docker, Vercel, Google Cloud, Linux, Figma, Photoshop',
      '<b>Idiomas</b> · Español (nativo), inglés (B2)',
    ]],
    ['Educación y formación', [
      '<b>Licenciatura en Educación, mención Informática Escolar</b> · UASD · En curso',
      '<b>Bootcamp en Data Science, Python y Machine Learning (240 horas)</b> · Talendig · 2025',
      '<b>Bootcamp en Desarrollador Full Stack (240 horas)</b> · Talendig · 2024',
      '<b>Habilitación Docente</b> · Universidad Católica de Santo Domingo · 2018',
      '<b>Curso Internacional sobre Liderazgo y Participación Comunitaria</b> · CEINDEM · 2025',
      '<b>Programa de Inglés (B2)</b> · MESCYT',
      '<b>Administración Electoral</b> · IESPEC',
      '<b>Operaciones Básicas de Programas de Oficina</b> · INFOTEP',
    ]],
    ['Emprendimientos', [
      '<b>DACAPAT SRL, propietario y jefe de compras</b> · 2020 – Presente · Proveedor del Estado: licitaciones y logística de suministro.',
      '<b>Producción agrícola</b> · 2014 – Presente · Ciclo de cultivos comerciales y análisis de costo-beneficio.',
    ]],
  ],
};

const en = {
  lang: 'en',
  certificates: 'Certificates',
  role: 'Data Analyst and Full Stack Web Developer',
  sections: [
    ['Profile', [
      'Data analyst and full stack web developer. I use Python and SQL for pipelines, predictive models and dashboards, and React, Next.js, Node.js and WordPress on the web. I currently teach data analysis and machine learning, and I am building an AI-powered supply chain SaaS for an Amazon seller.',
    ]],
    ['Experience', [
      job('Technical Instructor, Data Analysis and ML with Python', 'Talendig SRL', 'Aug 2026 – Present', [
        'Teach Python programming, data science and predictive modeling in a professional technician program, with a focus on practical application.',
      ]),
      job('AI SaaS Developer', 'Private Amazon seller · Freelance', 'May 2026 – Present', [
        'Building a custom SaaS to manage the supply chain.',
        'Integrating Claude and Amazon APIs to automate inventory analysis and support logistics decisions.',
      ]),
      job('Critical Infrastructure Recovery', 'KairosExperiences.com', 'Jan 2026', [
        'Recovered the corporate portal after a critical server failure.',
        'Repaired orphaned records with SQL directly in MySQL and cleared persistent 500 errors, keeping the performance configuration intact.',
      ]),
      job('Web Developer', 'feelthehealing.org · Freelance', 'Sep 2025 – Dec 2025', [
        'Built the site from scratch with WordPress and Elementor.',
        'Reached a PageSpeed score above 90 through technical SEO, WebP images and lazy loading.',
      ]),
      job('Data Analyst', 'AgroDashRD · Freelance', 'Apr 2025 – May 2025', [
        'Built an agricultural intelligence platform with Python and Streamlit.',
        'Automated sector data ingestion (ETL), cutting manual work by 40%.',
        'Deployed a Random Forest price prediction model with over 85% accuracy.',
      ]),
      job('Sales Representative and Assistant', 'Molinos del Lago SRL', 'Oct 2023 – Present', [
        'Handle B2B sales logistics and client relationships; track inventory turnover and sales indicators in Excel.',
      ]),
      job('Chief Operating Officer, previously Chief Content Editor and Customer Experience Manager', 'Crypto Matatan', 'Dec 2021 – Jan 2025', [
        'Ran daily operations of the education platform and set up team workflows in Asana and Notion.',
        'Led technical blockchain content and managed NFT launches end to end.',
        'Wrote support protocols and the knowledge base, and managed the Discord and Telegram community.',
      ]),
      job('Mathematics Tutor', 'Independent', '2018 – 2022', [
        'Taught algebra and pre-calculus with learning plans adapted to each student.',
      ]),
    ]],
    ['Projects', [
      '<b>Hojutsu Labs Bot</b> · Python Telegram bot that manages credentials automatically and integrates Stripe, PayPal and blockchain payments.',
      '<b>MintDev Setup</b> · Bash script that provisions Linux development environments.',
      '<b>Currency Converter</b> · Refactored Node.js backend for better responses and a refreshed Tailwind CSS interface.',
      '<b>Chatbot Demo</b> · Conversational interface on the Google Gemini API.',
    ]],
    ['Skills', [
      '<b>Data and ML</b> · Python (Pandas, NumPy), Scikit-learn, TensorFlow, PyTorch, Keras, EDA, web scraping, Streamlit, Power BI, Tableau, Excel',
      '<b>Web</b> · JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB, Tailwind CSS, Material UI, HTML5, WordPress, Elementor, technical SEO',
      '<b>Databases and tools</b> · MySQL, PostgreSQL, Git, GitHub, Docker, Vercel, Google Cloud, Linux, Figma, Photoshop',
      '<b>Languages</b> · Spanish (native), English (B2)',
    ]],
    ['Education and training', [
      '<b>BEd, School Informatics</b> · UASD · In progress',
      '<b>Data Science, Python and Machine Learning Bootcamp (240 hours)</b> · Talendig · 2025',
      '<b>Full Stack Developer Bootcamp (240 hours)</b> · Talendig · 2024',
      '<b>Teaching Qualification</b> · Universidad Católica de Santo Domingo · 2018',
      '<b>International Course on Leadership and Community Participation</b> · CEINDEM · 2025',
      '<b>English Program (B2)</b> · MESCYT',
      '<b>Electoral Administration</b> · IESPEC',
      '<b>Basic Office Software Operations</b> · INFOTEP',
    ]],
    ['Ventures', [
      '<b>DACAPAT SRL, owner and head of procurement</b> · 2020 – Present · State supplier: public tenders and supply logistics.',
      '<b>Agricultural production</b> · 2014 – Present · Commercial crop cycle and cost-benefit analysis.',
    ]],
  ],
};

export default [es, en];
