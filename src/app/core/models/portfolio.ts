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

export interface SpecialtyItem {
  readonly id: string;
  readonly icon: string;
  readonly title: string;
  readonly description: string;
  readonly imageUrl: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
}
