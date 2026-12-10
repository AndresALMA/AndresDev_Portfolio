import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { signal } from '@angular/core';

import { Home } from './home';
import { ProjectCatalog } from '../../core/services/project-catalog';
import { Project } from '../../core/models/project';
import { LocaleService } from '../../core/services/locale';

const sample: Project = {
  id: 'demo',
  title: 'Demo project',
  description: 'A typed demo project',
  evidence: 'Modeled the schema in PostgreSQL.',
  tech: ['angular'],
  pending: [],
  url: 'https://example.com/demo',
  videoUrl: '/videos/demo.mp4',
  indexLabel: '01 // DEMO',
  stackLabel: 'Angular / Spring',
};

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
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
    expect(element.querySelector('h1')?.textContent).toContain('Full-Stack');
    expect(element.querySelector('a[href="#proyectos"]')?.textContent).toContain('Ver proyectos');
  });

  it('renders the profile photo in the hero from the hero asset', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const photo = element.querySelector('img[alt="Andres Almarcha"]');

    expect(photo?.getAttribute('src')).toBe('/hero/tup.jpg');
  });

  it('renders featured case studies before engineering and skills', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const heading = element.querySelector('#featured-projects-heading');
    const engineering = element.querySelector('#ingenieria');
    const skills = element.querySelector('app-skills');

    expect(heading?.textContent).toContain('Proyectos');
    expect(heading?.textContent).toContain('Destacados');
    expect(element.querySelector('app-project-card')).not.toBeNull();
    expect(heading).not.toBeNull();
    expect(engineering).not.toBeNull();
    expect(skills).not.toBeNull();
    expect(heading!.compareDocumentPosition(engineering!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(engineering!.compareDocumentPosition(skills!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('shows contact section with working links', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const contact = element.querySelector('#contacto');

    expect(contact).not.toBeNull();
    expect(contact?.textContent).toContain('Creemos algo juntos');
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

  it('switches hero and contact copy when locale changes to English', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const locale = TestBed.inject(LocaleService);
    locale.setLocale('en');
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain("Let's talk");
    expect(element.textContent).toContain('Featured');
    expect(element.textContent).toContain('Projects');
    expect(element.textContent).toContain("Let's build together");
    expect(element.textContent).toContain('Open to junior opportunities');
  });
});
