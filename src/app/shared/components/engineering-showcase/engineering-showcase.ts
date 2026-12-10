import { Component, computed, inject, signal } from '@angular/core';

import { SpecialtyItem, VideoItem, VideoMode } from '../../../core/models/portfolio';
import { LocaleService } from '../../../core/services/locale';

const VIDEOS: readonly VideoItem[] = [
  { id: 'tcg', label: 'TCG Pokémon', posterUrl: '/videos/posters/demo_tcgpokemon.jpg', videoUrl: '/videos/demo_tcgpokemon.mp4' },
  { id: 'store', label: 'TCG Store', posterUrl: '/videos/posters/demo_tcg_pokestore.jpg', videoUrl: '/videos/demo_tcg_pokestore.mp4' },
  { id: 'skingraph', label: 'SkinGraph', posterUrl: '/videos/posters/demo_skingraph.jpg', videoUrl: '/videos/demo_skingraph.mp4' },
];

@Component({
  selector: 'app-engineering-showcase',
  standalone: true,
  templateUrl: './engineering-showcase.html',
  styleUrl: './engineering-showcase.css',
})
export class EngineeringShowcase {
  readonly locale = inject(LocaleService);
  readonly videos = VIDEOS;
  readonly videoMode = signal<VideoMode>('fixed');
  readonly activeVideoIndex = signal(0);

  readonly activeVideo = computed(() => this.videos[this.activeVideoIndex()] ?? this.videos[0]);

  readonly specialties = computed<readonly SpecialtyItem[]>(() => {
    const es = this.locale.locale() === 'es';
    return [
      {
        id: 'backend',
        icon: 'database',
        title: es ? 'Backend & APIs' : 'Backend & APIs',
        description: es
          ? 'APIs REST, reglas de negocio y persistencia con Java/Spring y Node/Express.'
          : 'REST APIs, business rules, and persistence with Java/Spring and Node/Express.',
        imageUrl: '/specialties/backend.jpg',
        ctaLabel: es ? 'Ver proyectos' : 'See projects',
        ctaHref: '#proyectos',
      },
      {
        id: 'frontend',
        icon: 'web',
        title: es ? 'Frontend productivo' : 'Product-focused frontend',
        description: es
          ? 'Interfaces tipadas con Angular/React, enfocadas en claridad y uso real.'
          : 'Typed interfaces with Angular/React, focused on clarity and real use.',
        imageUrl: '/specialties/web.jpg',
        ctaLabel: es ? 'Hablemos' : "Let's talk",
        ctaHref: '#contacto',
      },
      {
        id: 'data',
        icon: 'hub',
        title: es ? 'Datos & grafos' : 'Data & graphs',
        description: es
          ? 'Modelado en PostgreSQL, MongoDB, Redis y Neo4j según el problema.'
          : 'Modeling with PostgreSQL, MongoDB, Redis, and Neo4j based on the problem.',
        imageUrl: '/specialties/data.jpg',
        ctaLabel: es ? 'Ver evidencia' : 'See evidence',
        ctaHref: '#proyectos',
      },
    ];
  });

  setMode(mode: VideoMode): void {
    this.videoMode.set(mode);
  }

  selectVideo(index: number): void {
    this.activeVideoIndex.set(index);
  }
}
