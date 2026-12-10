import { TestBed } from '@angular/core/testing';

import { LocaleService } from '../../../core/services/locale';
import { SiteHeader } from './site-header';

describe('SiteHeader', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
    }).compileComponents();
  });

  it('exposes navigation to the main sections', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const links = Array.from(element.querySelectorAll('a[href]')).map((link) => link.getAttribute('href'));

    expect(links).toContain('#inicio');
    expect(links).toContain('#proyectos');
    expect(links).toContain('#ingenieria');
    expect(links).toContain('#contacto');
  });

  it('renders a CV download control with safe PDF targets', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const cvLink = Array.from(element.querySelectorAll('a')).find((link) =>
      (link.getAttribute('href') ?? '').endsWith('.pdf'),
    );

    expect(cvLink?.getAttribute('href')).toMatch(/^\/cv-(en|es)\.pdf$/);
    expect(cvLink?.getAttribute('target')).toBe('_blank');
    expect(cvLink?.getAttribute('rel')).toContain('noopener');
    expect(cvLink?.getAttribute('rel')).toContain('noreferrer');
    expect(cvLink?.getAttribute('aria-label')).toBeTruthy();
    expect(Array.from(element.querySelectorAll('a')).some((link) => link.getAttribute('href') === '#')).toBe(false);
  });

  it('renders the GitHub profile link and a contact CTA', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const github = element.querySelector('a[href="https://github.com/AndresALMA"]');
    const cta = Array.from(element.querySelectorAll('a')).find((link) => link.getAttribute('href') === '#contacto');

    expect(github?.getAttribute('target')).toBe('_blank');
    expect(github?.getAttribute('rel')).toContain('noopener');
    expect(cta?.textContent?.trim().length).toBeGreaterThan(0);
  });

  it('labels the brand link for assistive technology', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const brand = (fixture.nativeElement as HTMLElement).querySelector('a[aria-label="Andres Almarcha, home"]');

    expect(brand?.getAttribute('href')).toBe('#inicio');
  });

  it('shows mobile menu actions for navigation and profiles', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.componentInstance.menuOpen.set(true);
    fixture.detectChanges();
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const mobileNav = element.querySelector('#mobile-nav');

    expect(mobileNav?.textContent).toContain('Inicio');
    expect(mobileNav?.textContent).toContain('Proyectos');
    expect(mobileNav?.textContent).toContain('Ingeniería');
    expect(mobileNav?.textContent).toContain('Contacto');
    expect(mobileNav?.querySelector('a[href="https://github.com/AndresALMA"]')).not.toBeNull();
  });

  it('keeps the locale toggle in sync with the shared locale service', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const locale = TestBed.inject(LocaleService);
    locale.setLocale('en');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Home');
    expect(element.textContent).toContain("Let's talk");
  });
});
