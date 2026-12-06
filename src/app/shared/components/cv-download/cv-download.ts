import { Component } from '@angular/core';

@Component({
  selector: 'app-cv-download',
  templateUrl: './cv-download.html',
  styleUrl: './cv-download.css',
})
export class CvDownload {
  lang: 'es' | 'en' = 'en';

  get cvText(): string {
    return this.lang === 'es' ? 'Descargar CV' : 'Download CV';
  }

  get ariaLabel(): string {
    return this.lang === 'es'
      ? 'Descargar CV en español (PDF)'
      : 'Download resume in English (PDF)';
  }

  get cvHref(): string {
    return this.lang === 'es' ? '/cv-es.pdf' : '/cv-en.pdf';
  }

  setLang(l: 'es' | 'en'): void {
    this.lang = l;
  }
}