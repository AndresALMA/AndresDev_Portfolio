import { Component, inject } from '@angular/core';

import { Locale } from '../../../core/models/portfolio';
import { LocaleService } from '../../../core/services/locale';

@Component({
  selector: 'app-cv-download',
  templateUrl: './cv-download.html',
  styleUrl: './cv-download.css',
})
export class CvDownload {
  readonly locale = inject(LocaleService);

  get lang(): Locale {
    return this.locale.locale();
  }

  get cvText(): string {
    return this.lang === 'es' ? 'Descargar CV' : 'Download CV';
  }

  get ariaLabel(): string {
    return this.lang === 'es'
      ? 'Descargar CV en español (PDF)'
      : 'Download resume in English (PDF)';
  }

  get cvHref(): string {
    return this.locale.cvPath();
  }

  setLang(lang: Locale): void {
    this.locale.setLocale(lang);
  }
}
