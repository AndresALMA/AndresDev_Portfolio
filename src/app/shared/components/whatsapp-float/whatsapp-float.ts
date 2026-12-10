import { Component, computed, inject, input } from '@angular/core';

import { LocaleService } from '../../../core/services/locale';

@Component({
  selector: 'app-whatsapp-float',
  templateUrl: './whatsapp-float.html',
  styleUrl: './whatsapp-float.css',
})
export class WhatsappFloat {
  readonly phone = input('3515201040');
  private readonly locale = inject(LocaleService);

  readonly href = computed(() =>
    this.locale.buildWhatsAppLink(
      this.phone(),
      this.locale.locale() === 'es'
        ? 'Hola Andres, vi tu portfolio y me gustaría hablar con vos.'
        : "Hi Andres, I saw your portfolio and I'd like to get in touch.",
    ),
  );

  readonly label = computed(() =>
    this.locale.locale() === 'es' ? 'Contactar por WhatsApp' : 'Contact on WhatsApp',
  );
}
