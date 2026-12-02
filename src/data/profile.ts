export type Locale = 'en' | 'es';
type Localized<T = string> = Record<Locale, T>;

export const profile = {
  publicName: 'luisrcks.net',
  headline: {
    en: 'Data Engineer · AI Systems & Automation',
    es: 'Ingeniero de datos · Sistemas de IA y automatización',
  },
  intro: {
    en: 'I design production data pipelines, SQL architectures, and internal automation — combining ~3 years of hands-on data engineering with AI systems built to ship.',
    es: 'Diseño pipelines de datos en producción, arquitecturas SQL y automatizaciones internas, combinando ~3 años de ingeniería de datos con sistemas de IA listos para producción.',
  },
  location: {
    en: 'Madrid, Spain',
    es: 'Madrid, España',
  },
  availability: {
    en: 'Open to remote work',
    es: 'Disponible para trabajo remoto',
  },
  email: 'hello@luisrcks.net',
  github: 'https://github.com/luisrcksnet',
  website: 'https://luisrcks.net',
};

interface FocusPillar {
  index: string;
  title: Localized;
  description: Localized;
}

export const focus: FocusPillar[] = [
  {
    index: '01',
    title: {
      en: 'Data Engineering',
      es: 'Ingeniería de datos',
    },
    description: {
      en: 'Production ETL/ELT pipelines in Python, complex SQL modeling, REST/SOAP/Graph API integrations, orchestration, and automated data quality checks.',
      es: 'Pipelines ETL/ELT en Python para producción, modelado SQL avanzado, integración de APIs (REST, SOAP, Graph), orquestación y validación automatizada de datos.',
    },
  },
  {
    index: '02',
    title: {
      en: 'AI & Automation',
      es: 'IA y automatización',
    },
    description: {
      en: 'Agentic workflows, LLM-powered developer tooling, and end-to-end automation systems that turn repetitive operations into reliable software.',
      es: 'Flujos con agentes de IA, herramientas impulsadas por LLMs y automatizaciones de extremo a extremo que convierten procesos repetitivos en software fiable.',
    },
  },
  {
    index: '03',
    title: {
      en: 'Systems & Craft',
      es: 'Sistemas y ejecución',
    },
    description: {
      en: 'Linux-first engineering, reproducible Docker environments, CI/CD pipelines, modern data stack experiments, and building real projects in public.',
      es: 'Entornos Linux/CLI, contenedores reproducibles con Docker, CI/CD, experimentación con el modern data stack y proyectos reales construidos en abierto.',
    },
  },
];

interface SkillsGroup {
  title: Localized;
  items: (string | Localized)[];
}

export const skills: SkillsGroup[] = [
  {
    title: { en: 'Languages', es: 'Lenguajes' },
    items: ['Python', 'SQL (ANSI-SQL, T-SQL)', 'Scala', 'Java', 'TypeScript'],
  },
  {
    title: { en: 'Data & storage', es: 'Datos y almacenamiento' },
    items: [
      'PostgreSQL', 'SQL Server', 'MySQL', 'SQLite', 'Vertica', 'Apache Spark', 'Databricks',
      { en: 'Data modeling & warehousing', es: 'Modelado y data warehousing' },
    ],
  },
  {
    title: { en: 'Engineering & AI', es: 'Ingeniería e IA' },
    items: [
      'Linux / CLI', 'Git', 'Docker', 'GitHub Actions', 'Jenkins',
      { en: 'REST / SOAP / Graph APIs', es: 'APIs REST / SOAP / Graph' },
      { en: 'AI agents & LLM workflows', es: 'Agentes de IA y flujos con LLM' },
    ],
  },
  {
    title: { en: 'Spoken languages', es: 'Idiomas' },
    items: [
      { en: 'Spanish (native)', es: 'Español (nativo)' },
      { en: 'English (professional working proficiency)', es: 'Inglés (competencia profesional)' },
    ],
  },
];

export function skillNames(group: SkillsGroup, locale: Locale) {
  return group.items.map((item) => typeof item === 'string' ? item : item[locale]);
}
