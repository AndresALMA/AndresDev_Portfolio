import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';

import { LocaleService } from './locale';

describe('LocaleService', () => {
  function create(): LocaleService {
    TestBed.configureTestingModule({});
    return TestBed.inject(LocaleService);
  }

  it('defaults to Spanish', () => {
    const service = create();

    expect(service.locale()).toBe('es');
    expect(service.isSpanish()).toBe(true);
  });

  it('toggles between Spanish and English', () => {
    const service = create();

    service.toggle();
    expect(service.locale()).toBe('en');

    service.toggle();
    expect(service.locale()).toBe('es');
  });

  it('exposes the CV path for the active locale', () => {
    const service = create();

    expect(service.cvPath()).toBe('/cv-es.pdf');

    service.setLocale('en');
    expect(service.cvPath()).toBe('/cv-en.pdf');
  });

  it('builds a WhatsApp link with digits only and an encoded message', () => {
    const service = create();

    expect(service.buildWhatsAppLink('+54 351 520-1040', 'Hola, ¿hablamos?')).toBe(
      'https://wa.me/543515201040?text=Hola%2C%20%C2%BFhablamos%3F',
    );
  });

  it('syncs the document lang attribute with the locale', () => {
    const service = create();
    const document = TestBed.inject(DOCUMENT);

    TestBed.flushEffects();
    expect(document.documentElement.lang).toBe('es');

    service.setLocale('en');
    TestBed.flushEffects();
    expect(document.documentElement.lang).toBe('en');
  });
});
