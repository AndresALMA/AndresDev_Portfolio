import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cv-download',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv-download.html',
  styleUrl: './cv-download.css',
})
export class CvDownload {
  lang: 'es' | 'en' = 'es';

  get cvText(): string {
    return this.lang === 'es' ? 'Descargar CV' : 'Download Resume';
  }

  get cvHref(): string {
    return this.lang === 'es' ? '/cv-es.pdf' : '/cv-en.pdf';
  }

  setLang(l: 'es' | 'en'): void {
    this.lang = l;
  }
}
