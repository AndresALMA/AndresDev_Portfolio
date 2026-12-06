import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { signal } from '@angular/core';

import { Home } from './home';
import { ProjectCatalog } from '../../core/services/project-catalog';
import { Project } from '../../core/models/project';

const sample: Project = {
  id: 'demo',
  title: 'Demo project',
  description: 'A typed demo project',
  evidence: 'Modeled the schema in PostgreSQL.',
  tech: ['angular'],
  pending: [],
  url: 'https://example.com/demo',
  videoUrl: '/videos/demo.mp4',
};

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        {
          provide: ProjectCatalog,
          useValue: {
            projects: signal([sample]),
            status: signal('ready'),
            error: signal(null),
            load: () => of([sample]),
          },
        },
      ],
    }).compileComponents();
  });

  it('renders a semantic hero with a clear role and project CTA', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('h1')?.textContent).toContain('end-to-end web products');
    expect(element.textContent).toContain('Junior Full-Stack Developer');
    expect(element.querySelector('a[href="/projects"]')?.textContent).toContain('View projects');
  });

  it('renders the profile photo in the hero from the hero asset', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const photo = element.querySelector('img[alt="Andres Almarcha"]');

    expect(photo?.getAttribute('src')).toBe('/hero/tup.jpg');
  });

  it('renders featured case studies before skills', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const heading = element.querySelector('#featured-projects-heading');
    const skills = element.querySelector('app-skills');

    expect(heading?.textContent).toContain('Project case studies');
    expect(element.querySelector('app-project-card')).not.toBeNull();
    expect(heading).not.toBeNull();
    expect(skills).not.toBeNull();
    expect(heading!.compareDocumentPosition(skills!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('shows about and contact sections with working links', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const text = element.textContent ?? '';

    expect(text).toContain('About');
    expect(text).toContain('Contact');
    expect(element.querySelector('a[href="https://github.com/AndresALMA"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://www.linkedin.com/in/andres-almarcha-775110363/"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://wa.me/3515201040"]')).not.toBeNull();
    expect(element.querySelector('a[href="/cv-en.pdf"]')).not.toBeNull();
    expect(element.querySelector('a[href="/cv-es.pdf"]')).not.toBeNull();
  });

  it('does not render placeholder methodology content', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).not.toContain('[PLACEHOLDER]');
    expect(text).not.toContain('Beyond the code');
  });
});
