export type Locale = "es" | "en";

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

export interface UiCopy {
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    home: string;
    projects: string;
    experience: string;
    stack: string;
    education: string;
    cvButton: string;
    dockAriaLabel: string;
  };
  languageToggle: {
    ariaLabel: string;
  };
  hero: {
    badge: string;
    ctaProjects: string;
    ctaGithub: string;
    ctaCv: string;
    zoomAriaPrefix: string;
    closeLightboxAria: string;
    lightboxDialogPrefix: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    privateBadge: string;
    privateShort: string;
    repoLink: string;
    demoLink: string;
  };
  experience: {
    kicker: string;
    title: string;
  };
  stack: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAriaLabel: string;
    allTab: string;
    shortLabels: Record<SkillCategoryId, string>;
  };
  formation: {
    kicker: string;
    title: string;
    educationTitle: string;
    coursesTitle: string;
    languagesTitle: string;
  };
  footer: {
    title: string;
    subtitle: string;
    copyrightSuffix: string;
    cvLink: string;
  };
  copyEmail: {
    copy: string;
    copied: string;
    copyAria: string;
    copiedAria: string;
  };
  toolbar: {
    backMobile: string;
    backDesktop: string;
    formatHint: string;
    printMobile: string;
    printDesktop: string;
  };
  cv: {
    profileHeading: string;
    experienceHeading: string;
    skillsHeading: string;
    projectsHeading: string;
    educationHeading: string;
    languagesHeading: string;
    coursesHeading: string;
    qrLabel: string;
    qrAria: string;
  };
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

export const profileEn: Profile = {
  ...profile,
  headline: "Informatics Engineer · Full-Stack Developer",
  summary:
    "Informatics Engineer driven by continuous innovation, specializing in full-stack development, systems analysis, and scalable web application design. Strong hands-on experience with PHP (Laravel), TypeScript, JavaScript, Next.js, NestJS, Python, and PostgreSQL, integrating AI tools (Google Gemini and agents) to accelerate testing, technical documentation, and workflow automation.",
  skills: [
    {
      id: "backend",
      title: "Backend & Architecture",
      items: [
        "Laravel (PHP)",
        "NestJS (Node.js)",
        "RESTful APIs",
        "MVC Architecture",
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
      title: "Databases & Environment",
      items: [
        "PostgreSQL (pgAdmin)",
        "SQL",
        "Git / GitHub / GitLab",
        "Linux & CLI",
        "Windows",
        "Agile Methodologies",
      ],
    },
    {
      id: "ai",
      title: "Productivity & AI",
      items: ["Google Gemini", "AI Agents", "Workflow Automation"],
    },
  ],
  experience: [
    {
      role: "Systems Analyst – Software Development",
      organization:
        "Ministry of People's Power for Foreign Affairs (MPPRE)",
      department: "OTIC",
      period: "2024 – Present",
      current: true,
      highlights: [
        "Design, development, and maintenance of web applications and internal institutional management systems using MVC architecture and software engineering best practices.",
        "Full-stack implementation primarily with Laravel (PHP), as well as Next.js (React) on the frontend and NestJS (Node.js) on the backend, building RESTful APIs connected to PostgreSQL.",
        "Functional requirements analysis, data modeling, SQL queries, and collaborative version control with Git / GitLab under Agile methodologies.",
        "Integration of Google Gemini and AI agents as complementary tooling to accelerate testing, technical documentation, and operational task automation.",
      ],
    },
    {
      role: "Organization & Systems Administrative Assistant",
      organization: "FASMEE",
      department: "Planning and Budget Office",
      period: "2023",
      highlights: [
        "Elicitation, analysis, and documentation of administrative and budget processes for continuous improvement and systematization.",
        "Structuring of operating procedures, workflows, and tracking reports focused on institutional efficiency.",
        "Technical and operational support on organization and systems tools to coordinate internal processes.",
      ],
    },
    {
      role: "IT Help Desk Technician (C.A.U.)",
      organization: "National Assembly",
      department: "General Directorate of Information Technology",
      period: "2022 – 2023",
      highlights: [
        "Diagnosis and resolution of hardware, software, connectivity, and workstation configuration incidents across Linux and Windows environments.",
        "Preventive and corrective maintenance of IT equipment ensuring operational continuity and timely response times.",
        "Direct support to institutional users and technical logging of recurring incidents and resolutions.",
      ],
    },
  ],
  projects: [
    {
      title: "Institutional Management System",
      category: "Case Study",
      description:
        "Internal web platform featuring role-based access control, approval workflows, and automated report generation.",
      stack: ["Laravel", "PostgreSQL", "MVC Architecture", "REST API"],
      isPrivate: true,
    },
    {
      title: "Decoupled Full-Stack Architecture",
      category: "Web & API",
      description:
        "Modern strictly typed frontend consuming modular RESTful APIs with schema validation and relational persistence.",
      stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL"],
      isPrivate: false,
    },
    {
      title: "Process & Reporting Automation",
      category: "Tooling",
      description:
        "Utilities for batch processing, data normalization, and operational automation across Linux and Windows environments.",
      stack: ["Python", "SQL", "CLI"],
      isPrivate: false,
    },
  ],
  education: [
    {
      degree: "B.S. in Informatics Engineering",
      institution: "Universidad Alejandro de Humboldt (UAH)",
      location: "Caracas, Venezuela",
      period: "2018 – 2022",
    },
  ],
  courses: [
    {
      title: "Introduction to Programming (Level 1)",
      institution: "CENEAC – UCV",
      year: "2023",
    },
    {
      title: "Computer Repair",
      institution: "Universidad de Los Andes (ULA)",
      year: "2021",
    },
    {
      title: "Programming with Java (Level 1)",
      institution: "CENEAC",
      year: "2019",
    },
  ],
  languages: [
    {
      name: "Spanish",
      level: "Native",
    },
    {
      name: "English",
      level: "A1 – Basic working proficiency (reading technical documentation)",
    },
  ],
};

export const profiles: Record<Locale, Profile> = {
  es: profile,
  en: profileEn,
};

export const uiCopy: Record<Locale, UiCopy> = {
  es: {
    nav: {
      ariaLabel: "Navegación principal",
      mobileAriaLabel: "Secciones",
      home: "Inicio",
      projects: "Proyectos",
      experience: "Experiencia",
      stack: "Stack",
      education: "Formación",
      cvButton: "CV / PDF",
      dockAriaLabel: "Navegación rápida flotante",
    },
    languageToggle: {
      ariaLabel: "Cambiar idioma",
    },
    hero: {
      badge: "Ingeniería Web · Arquitectura & IA",
      ctaProjects: "Ver proyectos",
      ctaGithub: "GitHub",
      ctaCv: "Ver / Descargar CV",
      zoomAriaPrefix: "Ampliar foto de",
      closeLightboxAria: "Cerrar vista ampliada",
      lightboxDialogPrefix: "Foto ampliada de",
    },
    projects: {
      kicker: "Portafolio Técnico",
      title: "Proyectos y Casos de Estudio",
      subtitle:
        "Selección representativa de arquitectura, desarrollo full-stack y herramientas de automatización.",
      privateBadge: "Código privado",
      privateShort: "Privado",
      repoLink: "Repositorio",
      demoLink: "Demo",
    },
    experience: {
      kicker: "Trayectoria",
      title: "Experiencia Profesional",
    },
    stack: {
      kicker: "Tecnologías",
      title: "Stack Técnico",
      subtitle:
        "Herramientas, lenguajes y flujos de trabajo que utilizo en el ciclo de vida de desarrollo de software.",
      filterAriaLabel: "Filtrar categorías del stack técnico",
      allTab: "Todas",
      shortLabels: {
        backend: "Backend",
        frontend: "Frontend",
        data: "Datos & Entorno",
        ai: "Productividad & IA",
      },
    },
    formation: {
      kicker: "Formación Académica",
      title: "Educación, Cursos e Idiomas",
      educationTitle: "Educación",
      coursesTitle: "Formación complementaria",
      languagesTitle: "Idiomas",
    },
    footer: {
      title: "Contacto",
      subtitle:
        "Abierto a oportunidades de desarrollo full-stack, consultoría y colaboraciones técnicas.",
      copyrightSuffix: "Construido con Next.js, TypeScript y Tailwind CSS.",
      cvLink: "Ver versión imprimible del CV →",
    },
    copyEmail: {
      copy: "Copiar",
      copied: "Copiado",
      copyAria: "Copiar correo electrónico",
      copiedAria: "Correo copiado",
    },
    toolbar: {
      backMobile: "Volver",
      backDesktop: "Volver al portafolio",
      formatHint: "Formato Carta · 1 página",
      printMobile: "PDF",
      printDesktop: "Imprimir / Guardar PDF",
    },
    cv: {
      profileHeading: "Perfil Profesional",
      experienceHeading: "Experiencia Profesional",
      skillsHeading: "Competencias Técnicas",
      projectsHeading: "Proyectos y Casos de Estudio",
      educationHeading: "Educación",
      languagesHeading: "Idiomas",
      coursesHeading: "Formación Complementaria",
      qrLabel: "Portafolio Web",
      qrAria: "Código QR del portafolio web",
    },
  },
  en: {
    nav: {
      ariaLabel: "Primary navigation",
      mobileAriaLabel: "Sections",
      home: "Home",
      projects: "Projects",
      experience: "Experience",
      stack: "Stack",
      education: "Education",
      cvButton: "CV / PDF",
      dockAriaLabel: "Floating quick navigation",
    },
    languageToggle: {
      ariaLabel: "Switch language",
    },
    hero: {
      badge: "Web Engineering · Architecture & AI",
      ctaProjects: "View projects",
      ctaGithub: "GitHub",
      ctaCv: "View / Download CV",
      zoomAriaPrefix: "Enlarge photo of",
      closeLightboxAria: "Close enlarged view",
      lightboxDialogPrefix: "Enlarged photo of",
    },
    projects: {
      kicker: "Technical Portfolio",
      title: "Projects & Case Studies",
      subtitle:
        "Representative selection of architecture, full-stack development, and automation tooling.",
      privateBadge: "Private code",
      privateShort: "Private",
      repoLink: "Repository",
      demoLink: "Demo",
    },
    experience: {
      kicker: "Career",
      title: "Professional Experience",
    },
    stack: {
      kicker: "Technologies",
      title: "Tech Stack",
      subtitle:
        "Tools, languages, and workflows I use across the software development lifecycle.",
      filterAriaLabel: "Filter tech stack categories",
      allTab: "All",
      shortLabels: {
        backend: "Backend",
        frontend: "Frontend",
        data: "Data & Env",
        ai: "Productivity & AI",
      },
    },
    formation: {
      kicker: "Academic Background",
      title: "Education, Courses & Languages",
      educationTitle: "Education",
      coursesTitle: "Additional Training",
      languagesTitle: "Languages",
    },
    footer: {
      title: "Contact",
      subtitle:
        "Open to full-stack development opportunities, consulting, and technical collaborations.",
      copyrightSuffix: "Built with Next.js, TypeScript, and Tailwind CSS.",
      cvLink: "View printable CV version →",
    },
    copyEmail: {
      copy: "Copy",
      copied: "Copied",
      copyAria: "Copy email address",
      copiedAria: "Email copied",
    },
    toolbar: {
      backMobile: "Back",
      backDesktop: "Back to portfolio",
      formatHint: "US Letter · 1 page",
      printMobile: "PDF",
      printDesktop: "Print / Save PDF",
    },
    cv: {
      profileHeading: "Professional Profile",
      experienceHeading: "Professional Experience",
      skillsHeading: "Technical Skills",
      projectsHeading: "Projects & Case Studies",
      educationHeading: "Education",
      languagesHeading: "Languages",
      coursesHeading: "Additional Training",
      qrLabel: "Web Portfolio",
      qrAria: "Web portfolio QR code",
    },
  },
};
