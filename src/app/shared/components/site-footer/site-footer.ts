import { Component, inject } from '@angular/core';

import { LocaleService } from '../../../core/services/locale';
import { CvDownload } from '../cv-download/cv-download';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [CvDownload],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  readonly locale = inject(LocaleService);
  readonly year = 2026;
}
