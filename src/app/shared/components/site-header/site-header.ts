import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';

import { SectionId } from '../../../core/models/portfolio';
import { LocaleService } from '../../../core/services/locale';
import { CvDownload } from '../cv-download/cv-download';

interface HeaderNavItem {
  readonly id: SectionId;
  readonly es: string;
  readonly en: string;
}

const NAV_ITEMS: readonly HeaderNavItem[] = [
  { id: 'inicio', es: 'Inicio', en: 'Home' },
  { id: 'proyectos', es: 'Proyectos', en: 'Projects' },
  { id: 'ingenieria', es: 'Ingeniería', en: 'Engineering' },
  { id: 'contacto', es: 'Contacto', en: 'Contact' },
];

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CvDownload],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  readonly locale = inject(LocaleService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly navItems = NAV_ITEMS;
  readonly menuOpen = signal(false);
  readonly activeSection = signal<SectionId>('inicio');
  readonly isScrolled = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const onScroll = () => {
        this.isScrolled.set(window.scrollY > 20);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));

      if (typeof IntersectionObserver === 'undefined') {
        return;
      }

      const sections = this.navItems
        .map((item) => document.getElementById(item.id))
        .filter((section): section is HTMLElement => section !== null);

      if (sections.length === 0) {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target.id) {
            this.activeSection.set(visible.target.id as SectionId);
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
      );

      sections.forEach((section) => observer.observe(section));
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  navLabel(item: HeaderNavItem): string {
    return this.locale.locale() === 'es' ? item.es : item.en;
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
