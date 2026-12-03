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

  it('exposes navigation to home and projects', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nav a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/', '/projects']);
  });

  it('shows the CV as the only remaining placeholder without broken hrefs', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const markers = Array.from(element.querySelectorAll('[data-placeholder]'));

    expect(markers.map((marker) => marker.textContent?.trim())).toEqual(['[PLACEHOLDER] CV']);
    expect(markers[0].className).toContain('amber');
    expect(Array.from(element.querySelectorAll('a')).some((link) => link.getAttribute('href') === '#')).toBe(false);
  });

  it('renders real GitHub and LinkedIn profile links with icons and safe targets', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const links = Array.from(element.querySelectorAll('ul a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/AndresALMA',
      'https://www.linkedin.com/in/andres-almarcha-775110363/',
    ]);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('rel')).toContain('noreferrer');
      expect(link.getAttribute('aria-label')).toBeTruthy();
      expect(link.querySelector('img')?.getAttribute('src')).toMatch(/^\/logos\/[a-z]+\.svg$/);
    }
  });

  it('labels the brand link for assistive technology', async () => {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const brand = (fixture.nativeElement as HTMLElement).querySelector('header a');

    expect(brand?.getAttribute('aria-label')).toBe('AndresDev, home');
  });
});
