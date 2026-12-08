import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import { Locale } from '../models/portfolio';

export const DEFAULT_LOCALE: Locale = 'es';

/**
 * Bilingual state for the single-page portfolio.
 *
 * Replaces the imperative `toggleLocale()` helper from the Stitch prototype:
 * the locale lives in a signal and, in the browser only, keeps the document
 * `<html lang>` attribute in sync (SSR-safe via {@link isPlatformBrowser}).
 */
@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<Locale>(DEFAULT_LOCALE);

  readonly locale = this.current.asReadonly();
  readonly isSpanish = computed(() => this.current() === 'es');

  constructor() {
    effect(() => {
      const locale = this.current();
      if (isPlatformBrowser(this.platformId)) {
        this.document.documentElement.lang = locale;
      }
    });
  }

  setLocale(locale: Locale): void {
    this.current.set(locale);
  }

  toggle(): void {
    this.current.update((locale) => (locale === 'es' ? 'en' : 'es'));
  }

  /** CV file matching the active locale, served from `public/`. */
  cvPath(): string {
    return this.isSpanish() ? '/cv-es.pdf' : '/cv-en.pdf';
  }

  /** Builds a WhatsApp deep link with a prefilled, URL-encoded message. */
  buildWhatsAppLink(phone: string, message: string): string {
    const cleanPhone = phone.replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }
}
