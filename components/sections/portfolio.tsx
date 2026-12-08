"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import { LINK } from "@/components/ui/link-class";

type Localized = { en: string; es: string };

type Project = {
  id: number;
  title: string;
  description: Localized;
  image: string | Localized;
  technologies: string[];
  category: string;
  links: { demo: string; github: string };
  // Rendered only when filled with real values.
  date?: string;
  result?: Localized;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Feel The Healing",
    description: {
      en: "Comprehensive wellness services website developed in WordPress, focused on user accessibility and appointment management via instant messaging.",
      es: "Web de servicios de bienestar integral desarrollada en WordPress, enfocada en la accesibilidad del usuario y la gestión de citas mediante mensajería instantánea.",
    },
    image: "/feelthehealing.webp",
    technologies: ["WordPress", "PHP", "CSS"],
    category: "web",
    links: {
      demo: "https://feelthehealing.org",
      github: "#",
    },
  },
  {
    id: 2,
    title: "Kairos Experiences",
    description: {
      en: "Web Recovery & WPO: Server diagnostics and database restoration using raw SQL. Optimization of PHP processes and CSS style regeneration for speed and stability.",
      es: "Recuperación de Web & WPO: Diagnóstico de servidor y restauración de base de datos mediante SQL crudo. Optimización de procesos PHP y regeneración de estilos CSS para velocidad y estabilidad.",
    },
    image: "/kairos-banner.webp",
    technologies: ["PHP", "SQL", "CSS", "WPO"],
    category: "web",
    links: {
      demo: "https://kairosexperiences.com",
      github: "#",
    },
  },
  {
    id: 3,
    title: "Agrodash RD",
    description: {
      en: "Platform for Dominican Interday Market Analysis with Advanced Statistical KPIs, Insights with filters and Prediction Models",
      es: "Plataforma para análisis del mercado interdiario dominicano con KPIs estadísticos avanzados, insights con filtros y modelos de predicción",
    },
    image: "/Agrodash-main.webp",
    technologies: ["Python", "Streamlit", "Prophet", "CSS"],
    category: "data",
    links: {
      demo: "#",
      github: `${process.env.NEXT_PUBLIC_GITHUB}/AgroDashRD/`,
    },
  },
  {
    id: 4,
    title: "Currency Converter",
    description: {
      en: "A tool for managing exchange rates, tracking conversions, and analyzing historical data.",
      es: "Una herramienta para gestionar tasas de cambio, rastrear conversiones y analizar datos históricos.",
    },
    image: "/converter.webp",
    technologies: [
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Node.js",
      "React.js",
    ],
    category: "web",
    links: {
      demo: process.env.NEXT_PUBLIC_CURRENCY_CONVERTER_DEMO || "#",
      github: `${process.env.NEXT_PUBLIC_GITHUB}/conversor-de-moneda/`,
    },
  },
  {
    id: 5,
    title: "Hojutsu Bot",
    description: {
      en: "Telegram Group Management Bot Template",
      es: "Modelo para Bot de gestión de grupos de Telegram.",
    },
    image: "/hojutsu_bot.webp",
    technologies: ["Python", "Docker", "PostgreSQL", "FastAPI"],
    category: "tools",
    links: {
      demo: "#",
      github: `${process.env.NEXT_PUBLIC_GITHUB}/Hojutsu_Bot/`,
    },
  },
  {
    id: 6,
    title: "MintDev- For Linux Mint",
    description: {
      en: "An automated tool to quickly set up a professional development environment",
      es: "Una herramienta automatizada para configurar rápidamente un entorno de desarrollo profesional",
    },
    image: "/mintdev.webp",
    technologies: ["Shell"],
    category: "tools",
    links: {
      demo: "#",
      github: `${process.env.NEXT_PUBLIC_GITHUB}/mintdev/`,
    },
  },
  {
    id: 7,
    title: "ChatBot DEMO",
    description: {
      en: "Customizable and trainable Chatbot model for entrepreneurs and websites",
      es: "Modelo de Chatbot personalizable y entrenable para emprendedores y páginas web",
    },
    image: "/ChatBotDEMo.webp",
    technologies: ["JavaScript", "CSS", "HTML"],
    category: "ai",
    links: {
      demo: "#",
      github: `${process.env.NEXT_PUBLIC_GITHUB}/ChatbotM-demo/`,
    },
  },
  {
    id: 8,
    title: "CoinLarimar",
    description: {
      en: "Crypto analysis WebApp with dashboard, news, portfolio, trading journal, position calculator, whale tracker, and personal AI.",
      es: "WebApp de análisis de criptomonedas con dashboard, noticias, portafolio, diario de trading, calculadora de posiciones, rastreador de ballenas e IA personal.",
    },
    image: {
      en: "/CoinLarimarEN.webp",
      es: "/CoinLarimarES.webp",
    },
    technologies: ["Flutter", "Firebase", "Make", "Vertex AI"],
    category: "web",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    id: 9,
    title: "SillageWorld",
    description: {
      en: "A fragrance dropshipping e-commerce platform",
      es: "Una plataforma de e-commerce de dropshipping de fragancias",
    },
    image: {
      en: "/SillageWorld.webp",
      es: "/MundoSillage.webp",
    },
    technologies: ["Vue.js", "Node.js", "MongoDB", "Stripe"],
    category: "web",
    links: {
      demo: "#",
      github: "#",
    },
  },
];
const categories = [
  { id: "all", label: { en: "All", es: "Todos" } },
  { id: "web", label: { en: "Web Apps", es: "Apps Web" } },
  { id: "data", label: { en: "Data Analysis", es: "Análisis de Datos" } },
  { id: "ai", label: { en: "AI/ML", es: "IA/ML" } },
  { id: "tools", label: { en: "Tools/DevOps", es: "Herramientas/DevOps" } },
];

export default function Portfolio() {
  const { language } = useLanguage();
  const es = language === "es";
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="container py-16 lg:py-24">
      <div className="grid gap-y-4 pb-10 md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-10 md:col-start-3">
          <h2 className="text-[2.75rem] font-bold leading-[1.05]">
            {es ? "Portafolio" : "Portfolio"}
          </h2>
          <p className="mt-4 max-w-[65ch] text-xl leading-normal">
            {es
              ? "Proyectos recientes enfocados en resultados y rendimiento."
              : "Recent projects focused on results and performance."}
          </p>
          <div
            className="mt-6 flex flex-wrap gap-x-6"
            role="group"
            aria-label={es ? "Filtrar por categoría" : "Filter by category"}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={activeCategory === category.id}
                className="border-b-2 border-transparent py-2 text-muted-foreground hover:text-foreground aria-pressed:border-primary aria-pressed:text-foreground"
              >
                {category.label[language]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul>
        {filteredProjects.map((project) => {
          const entry = `E-${String(project.id).padStart(2, "0")}`;
          const { demo, github } = project.links;
          return (
            <li key={project.id} className="grid md:grid-cols-12 md:gap-x-6">
              <div className="border-t border-border pt-6 font-mono text-sm text-muted-foreground md:col-span-2 md:border-r md:border-r-primary md:pb-10 md:pr-4">
                <p>{entry}</p>
                {project.date && <p>{project.date}</p>}
              </div>
              <article className="border-border pb-10 pt-4 md:col-span-10 md:border-t md:pt-6">
                <h3 className="text-[1.75rem] font-bold leading-[1.15]">{project.title}</h3>
                <div className="mt-4 grid items-start gap-6 lg:grid-cols-2">
                  <figure>
                    <Image
                      src={typeof project.image === "string" ? project.image : project.image[language]}
                      alt={project.title}
                      width={640}
                      height={360}
                      sizes="(min-width: 1400px) 552px, (min-width: 1024px) 40vw, (min-width: 768px) 80vw, 100vw"
                      className="aspect-video h-auto w-full border border-border object-cover object-top"
                    />
                    <figcaption className="mt-2 font-mono text-sm text-muted-foreground">
                      Fig. {entry}
                    </figcaption>
                  </figure>
                  <div>
                    <dl className="max-w-[65ch] space-y-4 leading-relaxed">
                      <div>
                        <dt className="font-bold">{es ? "Método" : "Method"}</dt>
                        <dd>{project.technologies.join(", ")}</dd>
                      </div>
                      <div>
                        <dt className="font-bold">{es ? "Notas" : "Notes"}</dt>
                        <dd>{project.description[language]}</dd>
                      </div>
                      {project.result && (
                        <div>
                          <dt className="font-bold">{es ? "Resultado" : "Result"}</dt>
                          <dd>{project.result[language]}</dd>
                        </div>
                      )}
                    </dl>
                    {(demo !== "#" || github !== "#") && (
                      <p className="mt-4 flex gap-x-6">
                        {demo !== "#" && (
                          <a
                            href={demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK}
                            aria-label={es ? `Ver demo de ${project.title}` : `View ${project.title} demo`}
                          >
                            Demo
                          </a>
                        )}
                        {github !== "#" && (
                          <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK}
                            aria-label={es ? `Ver código de ${project.title}` : `View ${project.title} code`}
                          >
                            {es ? "Código" : "Code"}
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="grid border-t border-border pt-6 md:grid-cols-12 md:gap-x-6">
        <p className="max-w-[65ch] text-xl leading-normal md:col-span-10 md:col-start-3">
          {es
            ? "¿Interesado en trabajar juntos? Hablemos sobre tu próximo proyecto."
            : "Interested in working together? Let's discuss your next project."}{" "}
          <a href="#contact" className={LINK}>
            {es ? "Iniciar Conversación" : "Start Conversation"}
          </a>
        </p>
      </div>
    </div>
  );
}
