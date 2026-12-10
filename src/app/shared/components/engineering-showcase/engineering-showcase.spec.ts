import { TestBed } from '@angular/core/testing';

import { LocaleService } from '../../../core/services/locale';
import { EngineeringShowcase } from './engineering-showcase';

describe('EngineeringShowcase', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngineeringShowcase],
    }).compileComponents();
  });

  it('renders the engineering section with fixed video mode by default', async () => {
    const fixture = TestBed.createComponent(EngineeringShowcase);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const fixed = Array.from(element.querySelectorAll('button')).find((b) => b.textContent?.includes('Video fijo'));

    expect(element.querySelector('#ingenieria')).not.toBeNull();
    expect(fixed?.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelectorAll('video').length).toBe(1);
  });

  it('switches to carousel mode', async () => {
    const fixture = TestBed.createComponent(EngineeringShowcase);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const carousel = Array.from(element.querySelectorAll('button')).find((b) => b.textContent?.includes('Deslizable'));

    carousel?.click();
    fixture.detectChanges();

    expect(carousel?.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelectorAll('video').length).toBe(3);
  });

  it('renders three specialty cards', async () => {
    const fixture = TestBed.createComponent(EngineeringShowcase);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('article').length).toBe(3);
    expect(element.textContent).toContain('Backend & APIs');
  });

  it('renders English labels when locale is en', async () => {
    const fixture = TestBed.createComponent(EngineeringShowcase);
    TestBed.inject(LocaleService).setLocale('en');
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Software Engineering');
    expect(element.textContent).toContain('Fixed video');
  });
});
