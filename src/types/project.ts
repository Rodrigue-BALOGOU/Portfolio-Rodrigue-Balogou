// Types for portfolio project data

export interface ProjectImage {
  src: string;
  title: string;
  desc: string;
}

export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'Completed' | string;

export interface Project {
  slug: string;
  number: string;
  category?: string;
  status: ProjectStatus;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  image: string;
  tags: string[];
  githubUrl?: string;
  github?: string;
  youtubeUrl?: string;
  demo?: string;
  featured?: boolean;
  screenshots?: ProjectImage[];
}

export interface SecondaryProject {
  id?: string;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
  icon: string;
  tags: string[];
  status: ProjectStatus;
  images?: ProjectImage[];
  githubUrl?: string;
  github?: string;
  youtubeUrl?: string;
  demo?: string;
}

export interface DevProject {
  icon: string;
  title: string;
  badge: { text: { en: string; fr: string }; type: 'live' | 'demo' };
  description: { en: string; fr: string };
  links: { label: { en: string; fr: string }; url: string }[];
}
