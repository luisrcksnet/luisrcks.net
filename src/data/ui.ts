import type { Locale } from './profile';

export type Page = '' | `projects/${string}`;

export function route(locale: Locale, page: Page = '') {
  return `/${locale === 'es' ? 'es/' : ''}${page ? `${page}/` : ''}`;
}

export const ui = {
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    theme: 'Light theme',
    projects: 'Projects',
    focus: 'Focus',
    skills: 'Technical stack',
    contact: 'Contact',
    backToProjects: 'All projects',
    backToPortfolio: 'Back to portfolio',
    print: 'Download / Print PDF',
    inProgress: 'In progress · Building in public',
    imageAlt: 'Rust-colored ridges of dust and gas beneath a field of blue stars in the Carina Nebula',
    imageTitle: 'Cosmic Cliffs · NGC 3324',
  },
  es: {
    skip: 'Saltar al contenido',
    navigation: 'Navegación principal',
    language: 'Idioma',
    theme: 'Tema claro',
    projects: 'Proyectos',
    focus: 'Enfoque',
    skills: 'Tecnologías',
    contact: 'Contacto',
    backToProjects: 'Todos los proyectos',
    backToPortfolio: 'Volver al portafolio',
    print: 'Descargar / Imprimir PDF',
    inProgress: 'En curso · Desarrollo en abierto',
    imageAlt: 'Crestas de polvo y gas de color óxido bajo un campo de estrellas azules en la nebulosa de Carina',
    imageTitle: 'Acantilados Cósmicos · NGC 3324',
  },
};
