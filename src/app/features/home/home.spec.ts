import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders a semantic hero with a link to the projects page', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('section')).not.toBeNull();
    expect(element.querySelector('h1')?.textContent).toContain('Andres');
    expect(element.querySelector('a[href="/projects"]')).not.toBeNull();
  });

  it('describes the frontend and backend practice areas', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Angular');
    expect(text).toContain('TypeScript');
  });

  it('uses one main heading and a descriptive projects link', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('a[href="/projects"]')?.textContent?.trim()).toContain('project portfolio');
  });

  it('renders the profile photo in the hero from the hero asset', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const photo = element.querySelector('img[alt="Andres"]');

    expect(photo?.getAttribute('src')).toBe('/hero/tup.jpg');
    expect(element.querySelector('[data-profile-photo]')).toBeNull();
  });

  it('renders the methodology and project knowledge cards with pending fields', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const text = element.textContent ?? '';

    expect(element.querySelectorAll('[data-methodology]').length).toBe(8);
    expect(text).toContain('Scrum');
    expect(text).toContain('BPMN');
    expect(text).toContain('UML');
    expect(text).toContain('Kanban');
    expect(text).toContain('Project management');
    expect(text).toContain('Feasibility and viability');
    expect(text).toContain('Cost estimation');
    expect(text).toContain('PMBOK guides');
    expect(element.querySelectorAll('[data-methodology] [data-pending] li').length).toBeGreaterThanOrEqual(5);
  });

  it('places the methodology section before the software logo carousel', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const methodology = element.querySelector('[data-methodology]');
    const skills = element.querySelector('app-skills');

    expect(methodology).not.toBeNull();
    expect(skills).not.toBeNull();
    expect(methodology!.compareDocumentPosition(skills!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
