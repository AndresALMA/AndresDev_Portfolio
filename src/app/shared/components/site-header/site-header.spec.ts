import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SiteHeader } from './site-header';

describe('SiteHeader', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeader],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('exposes navigation to the work, about and contact sections', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const links = Array.from(element.querySelectorAll('a[href]')).map((link) => link.getAttribute('href'));

    expect(links).toContain('#work');
    expect(links).toContain('#about');
    expect(links).toContain('#contact');
    expect(links).not.toContain('/projects');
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

  it('renders real GitHub and LinkedIn profile links with safe targets', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const profileLinks = Array.from(element.querySelectorAll('a')).filter((link) => {
      const href = link.getAttribute('href') ?? '';
      return href.includes('github.com/') || href.includes('linkedin.com/');
    });

    expect(profileLinks.map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/AndresALMA',
      'https://www.linkedin.com/in/andres-almarcha-775110363/',
    ]);

    for (const link of profileLinks) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('rel')).toContain('noreferrer');
      expect(link.getAttribute('aria-label')).toBeTruthy();
    }
  });

  it('labels the brand link for assistive technology', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const brand = (fixture.nativeElement as HTMLElement).querySelector('a[aria-label="AndresDev, home"]');

    expect(brand?.getAttribute('href')).toBe('/');
  });

  it('shows mobile menu actions for navigation and profiles', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.componentInstance.menuOpen = true;
    fixture.detectChanges();
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const mobileNav = element.querySelector('#mobile-nav');

    expect(mobileNav?.textContent).toContain('Work');
    expect(mobileNav?.textContent).toContain('About');
    expect(mobileNav?.textContent).toContain('Contact');
    expect(mobileNav?.querySelector('a[href="https://github.com/AndresALMA"]')).not.toBeNull();
    expect(mobileNav?.querySelector('a[href="https://www.linkedin.com/in/andres-almarcha-775110363/"]')).not.toBeNull();
    expect(mobileNav?.textContent).toContain('Resume');
  });
});
