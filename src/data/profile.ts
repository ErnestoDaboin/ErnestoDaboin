export type SkillCategoryId = "backend" | "frontend" | "data" | "ai";

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  department: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  stack: string[];
  isPrivate: boolean;
  repoUrl?: string;
  demoUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CourseItem {
  title: string;
  institution: string;
  year: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface PhoneItem {
  display: string;
  href: string;
}

export interface Profile {
  fullName: string;
  shortName: string;
  headline: string;
  location: string;
  email: string;
  phones: PhoneItem[];
  website: string;
  cvUrl: string;
  github: string;
  githubHandle: string;
  summary: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  courses: CourseItem[];
  languages: LanguageItem[];
}

export const profile: Profile = {
  fullName: "Ernesto Roy Daboin González",
  shortName: "Ernesto Daboin",
  headline: "Ingeniero en Informática · Desarrollador Full-Stack",
  location: "Caracas, Venezuela",
  email: "ernesto1723.ed@gmail.com",
  phones: [
    { display: "+58 424-190-4627", href: "+584241904627" },
    { display: "+58 416-420-4146", href: "+584164204146" },
  ],
  website: "https://ernestodaboin.github.io/ErnestoDaboin",
  cvUrl: "https://ernestodaboin.github.io/ErnestoDaboin/cv/",
  github: "https://github.com/ErnestoDaboin",
  githubHandle: "github.com/ErnestoDaboin",
  summary:
    "Ingeniero en Informática orientado a la innovación constante, especializado en desarrollo full-stack, análisis de sistemas y diseño de aplicaciones web escalables. Sólido manejo de PHP (Laravel), TypeScript, JavaScript, Next.js, NestJS, Python y PostgreSQL, integrando herramientas de IA (Google Gemini y agentes) para acelerar pruebas, documentación y automatización de flujos operativos.",
  skills: [
    {
      id: "backend",
      title: "Backend & Arquitectura",
      items: [
        "Laravel (PHP)",
        "NestJS (Node.js)",
        "APIs RESTful",
        "Arquitectura MVC",
        "Python",
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      items: [
        "Next.js (React)",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "HTML5 / CSS3",
      ],
    },
    {
      id: "data",
      title: "Bases de Datos & Entorno",
      items: [
        "PostgreSQL (pgAdmin)",
        "SQL",
        "Git / GitHub / GitLab",
        "Linux & Consola (CLI)",
        "Windows",
        "Metodologías Ágiles",
      ],
    },
    {
      id: "ai",
      title: "Productividad & IA",
      items: ["Google Gemini", "Agentes de IA", "Automatización de flujos"],
    },
  ],
  experience: [
    {
      role: "Analista de Sistemas – Área de Desarrollo",
      organization:
        "Ministerio del Poder Popular para Relaciones Exteriores (MPPRE)",
      department: "OTIC",
      period: "2024 – Actualidad",
      current: true,
      highlights: [
        "Diseño, desarrollo y mantenimiento de aplicaciones web y sistemas internos de gestión institucional bajo arquitectura MVC y buenas prácticas de ingeniería de software.",
        "Implementación full-stack principalmente con Laravel (PHP), así como con Next.js (React) en el frontend y NestJS (Node.js) en el backend, desarrollando APIs RESTful conectadas a PostgreSQL.",
        "Análisis de requerimientos funcionales, modelado de datos, consultas SQL y control de versiones colaborativo en Git / GitLab bajo metodologías ágiles.",
        "Integración de Google Gemini y agentes de IA como herramienta complementaria para acelerar pruebas, documentación técnica y automatización de tareas operativas.",
      ],
    },
    {
      role: "Asistente Administrativo de Organización y Sistemas",
      organization: "FASMEE",
      department: "Oficina de Planificación y Presupuesto",
      period: "2023",
      highlights: [
        "Levantamiento, análisis y documentación de procesos administrativos y presupuestarios para su mejora continua y sistematización.",
        "Estructuración de procedimientos operativos, flujos de trabajo y reportes de seguimiento orientados a la eficiencia institucional.",
        "Apoyo técnico-operativo en herramientas de organización y sistemas para la coordinación de procesos internos.",
      ],
    },
    {
      role: "Técnico del Centro de Atención al Usuario (C.A.U.)",
      organization: "Asamblea Nacional",
      department: "Dirección General de Tecnología de la Información",
      period: "2022 – 2023",
      highlights: [
        "Diagnóstico y resolución de incidencias de hardware, software, conectividad y configuración de estaciones de trabajo en entornos Linux y Windows.",
        "Mantenimiento preventivo y correctivo de equipos informáticos asegurando continuidad operativa y tiempos de respuesta oportunos.",
        "Atención directa a usuarios institucionales y registro técnico de incidencias y soluciones recurrentes.",
      ],
    },
  ],
  projects: [
    {
      title: "Sistema de Gestión Institucional",
      category: "Caso de Estudio",
      description:
        "Plataforma web interna con control de roles, flujo de aprobaciones y generación de reportes automatizados.",
      stack: ["Laravel", "PostgreSQL", "Arquitectura MVC", "REST API"],
      isPrivate: true,
    },
    {
      title: "Arquitectura Full-Stack Desacoplada",
      category: "Web & API",
      description:
        "Frontend moderno con tipado estricto consumiendo APIs RESTful modulares con validación de esquemas y persistencia relacional.",
      stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL"],
      isPrivate: false,
    },
    {
      title: "Automatización de Procesos y Reportes",
      category: "Tooling",
      description:
        "Utilidades para procesamiento por lotes, normalización de datos y automatización operativa en entornos Linux y Windows.",
      stack: ["Python", "SQL", "CLI"],
      isPrivate: false,
    },
  ],
  education: [
    {
      degree: "Ingeniería en Informática",
      institution: "Universidad Alejandro de Humboldt (UAH)",
      location: "Caracas, Venezuela",
      period: "2018 – 2022",
    },
  ],
  courses: [
    {
      title: "Introducción a la Programación (Nivel 1)",
      institution: "CENEAC – UCV",
      year: "2023",
    },
    {
      title: "Reparación de Computadoras",
      institution: "Universidad de Los Andes (ULA)",
      year: "2021",
    },
    {
      title: "Programación con Java (Nivel 1)",
      institution: "CENEAC",
      year: "2019",
    },
  ],
  languages: [
    {
      name: "Español",
      level: "Nativo",
    },
    {
      name: "Inglés",
      level: "Nivel A1 – Básico instrumental (lectura de documentación técnica)",
    },
  ],
};
