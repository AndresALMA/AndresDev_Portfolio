/** Domain types for the spaportv2 single-page experience. */

export type SectionId = 'inicio' | 'proyectos' | 'ingenieria' | 'contacto';

export type VideoMode = 'fixed' | 'carousel';

export type Locale = 'es' | 'en';

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
}

export interface VideoItem {
  readonly id: string;
  readonly label: string;
  readonly posterUrl: string;
  readonly videoUrl?: string;
}
