// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  threejs,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  user1,
  user2,
  user3,
  youtube,
  linkedin,
  twitter,
  github,
} from "../assets";

// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "Sobre Mí",
    link: null,
  },
  {
    id: "work",
    title: "Experiencia",
    link: null,
  },
  {
    id: "contact",
    title: "Contacto",
    link: null,
  },
  {
    id: "source-code",
    title: "Código Fuente",
    link: "http://www.github.com/sanidhyy/3d-portfolio/",
  },
] as const;

// Services
export const SERVICES = [
  {
    title: "Diseño Estructural",
    icon: web,
  },
  {
    title: "Fotogrametria y Urbanismo",
    icon: mobile,
  },
  {
    title: "Obras Civiles",
    icon: backend,
  },
  {
    title: "Creador de Contenido",
    icon: creator,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  
] as const;

// Experiences
export const EXPERIENCES = [
  {
    title: "Residente Practicante- Planta de tramiento de aguas residuales",
    company_name: "GAD Municipal del cantón Guano",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Enero 2021 - Marzo 2021",
    points: [
      "Supervisión de personal y manejo de cuadrillas.",
      "Coordinación y seguimiento del proyecto de la mano del fiscalizador de obra.",
      "Cumplimineto de plazos y entrega de informes de avance de obra.",
  
    ],
  },
  {
    title: "Coordinador de infraestructuras",
    company_name: "Universidad Nacional De Chimborazo",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Abril 2023 - Junio 2023",
    points: [
      "Coordinación de actividades de mantenimiento en infraestructura.",
      "Inspecciones técnicas y seguimiento de proyectos.",
      "Colaboración en tareas administrativas e ingeniería.",
      "Desarrollo de nuevos proyectos de infraestructura.",
    ],
  },
  {
    title: "Coordinador de Semillero de Investigación de la carrera de Ingeniería Civil",
    company_name: "Universidad Nacional De Chimborazo",
    icon: shopify,
    iconBg: "#383E56",
    date: "Mayo 2023 - Junio 2025",
    points: [
      "Planificación y desarrollo de actividades académicas y de investigación.",
      "Creación de proyectos de investigación orientados a las areas de materiales, recursos hídricos y estructuras.",
      "Organización y participación de concursos, congresos y competencias nacionales de Ingeniería Civil.",
      "Fortalecimiento del vinculo entre docentes y estudiantes para el desarrollo de proyectos de investigación.",
    ],
  },
  {
    title: "Voluntario Internacional-Service Civique",
    company_name: "Ligue de l'enseignement 18",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "Coordinación y ejecución de proyectos de desarrollo humano, inclusión social e intercambio intercultural.",
      "Diseño y facilitación de actividades educativas, culturales e interculturales para niños, jovenes y adultos mayores.",
      "Desarrollo de programas multiculturales con 16 nacionalidades diferentes.",
      "Ampliación de la red de contactos internacionales en todos los campos profesionales.",
    ],
  },
] as const;

// Testimonials
export const TESTIMONIALS = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: user1,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: user2,
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: user3,
  },
] as const;

// Projects
export const PROJECTS = [
  {
    name: "Evaluación del impacto de sequias meteorolígicas en el sistema de agua potable del cantón Guano",
    description:
      "Evaluar el impacto de las sequías meteorológica en base a indicadores de desempeño en los sistemas de agua potable en el cantón Guano.",
    tags: [
      {
        name: "Agua potable",
        color: "blue-text-gradient",
      },
      {
        name: "Sequías Meteorológicas",
        color: "green-text-gradient",
      },
      {
        name: "Estudio de Impacto",
        color: "pink-text-gradient",
      },
    ],
    image: project1,
    live_site_link: "https://drive.google.com/drive/folders/1UgeYoC9FgMVVozmKxb43DAii4Wy2Ywq3?usp=sharing",
  },
  {
    name: "Civil Engineering Papers",
    description:
      "Una serie técnica que documenta el desarrollo integral de un proyecto de ingeniería civil, mostrando de forma visual y didáctica cada etapa del diseño y análisis estructural de un bar de estilo colonial.",
    tags: [
      {
        name: "Arquitectura Colonial",
        color: "blue-text-gradient",
      },
      {
        name: "Diseño Estructural",
        color: "green-text-gradient",
      },
      {
        name: "Educación en Ingeniería Civil",
        color: "pink-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/sanidhyy/fitness-app",
    live_site_link: "https://drive.google.com/drive/folders/10vwwLIKo6l8HoX1kTj3Z-MENaGwx2mVQ?usp=sharing",
  },
  {
    name: "Semillero de Investigación de la carrera de Ingeniería Civil, MaterTech",
    description:
      "Semillero de Investigación de la carrera de Ingeniería Civil, promoviendo el desarrollo de proyectos científicos, la participación en concursos académicos y la vinculación entre estudiantes y docentes investigadores.",
    tags: [
      {
        name: "Investigación Científica",
        color: "blue-text-gradient",
      },
      {
        name: "Participación en Concursos",
        color: "green-text-gradient",
      },
      {
        name: "Vinculación Académica",
        color: "pink-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/sanidhyy/admin-dashboard",
    live_site_link: "https://drive.google.com/drive/folders/1ZYqSK5z4BQ3YTAQJsYCQCqFf36rNmGI0?usp=sharing",
  },
] as const;

export const SOCIALS = [
  {
    name: "Linkedin",
    icon: linkedin,
    link: "https://www.linkedin.com/in/jmmonge/",
  },
  
] as const;
