import { ComponentFixture, TestBed } from '@angular/core/testing';

import { skillById } from '../../../core/data/skills';
import { LocaleService } from '../../../core/services/locale';
import { Project } from '../../../core/models/project';
import { ProjectCard } from './project-card';

const sample: Project = {
  id: 'demo',
  title: 'Demo project',
  description: 'A typed demo project',
  evidence: 'Modeled the schema in PostgreSQL.',
  problem: 'Needed a real data model.',
  role: 'Built the full stack.',
  nextImprovement: 'Add more tests.',
  tech: ['angular', 'typescript', 'postgres'],
  pending: ['[PLACEHOLDER] project URL'],
  url: 'https://example.com/demo',
  imageUrl: 'https://example.com/demo.png',
  indexLabel: '01 // DEMO',
  category: 'Full-Stack',
  statusBadge: 'Live repo',
  stackLabel: 'Angular / Spring Boot',
  highlights: ['Built the full stack.', 'Shipped a typed model.'],
};

describe('ProjectCard', () => {
  let fixture: ComponentFixture<ProjectCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
    }).compileComponents();

    TestBed.inject(LocaleService).setLocale('en');
    fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', sample);
    fixture.componentRef.setInput('index', 0);
    fixture.componentRef.setInput('expanded', true);
    await fixture.whenStable();
  });

  it('renders the title, description, evidence and one badge per technology id', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h3')?.textContent).toContain(sample.title);
    expect(element.textContent).toContain(sample.description);
    expect(element.textContent).toContain(sample.evidence);
    expect(Array.from(element.querySelectorAll('[data-tech] li')).map((item) => item.textContent?.trim())).toEqual(
      sample.tech.map((id) => skillById.get(id)?.name),
    );
  });

  it('renders case-study fields when present', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Problem');
    expect(element.textContent).toContain(sample.problem);
    expect(element.textContent).toContain('My role');
    expect(element.textContent).toContain(sample.role);
    expect(element.textContent).toContain('Next improvement');
    expect(element.textContent).toContain(sample.nextImprovement);
  });

  it('renders a real external link with a safe target and rel', () => {
    const link = (fixture.nativeElement as HTMLElement).querySelector('a[href]');

    expect(link?.getAttribute('href')).toBe(sample.url);
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toContain('noopener');
    expect(link?.getAttribute('rel')).toContain('noreferrer');
  });

  it('gives the case-study image a non-empty alt text', () => {
    const image = (fixture.nativeElement as HTMLElement).querySelector('img[alt^="Screenshot of"]');

    expect(image).not.toBeNull();
    expect(image?.getAttribute('alt')).toBe(`Screenshot of ${sample.title}`);
  });

  it('uses a link text that names the action', () => {
    const link = (fixture.nativeElement as HTMLElement).querySelector('a[href]');

    expect(link?.textContent).toContain('View code');
  });

  it('highlights every pending field so missing information is visible', () => {
    const element = fixture.nativeElement as HTMLElement;
    const pending = element.querySelector('[data-pending]');

    expect(pending?.textContent).toContain('[PLACEHOLDER] project URL');
    expect(pending?.className).toContain('amber');
    expect(pending?.querySelectorAll('li').length).toBe(1);
  });

  it('reserves media space and omits the link when no media or URL is available', async () => {
    const pending: Project = {
      id: 'pending',
      title: 'Pending project',
      description: 'Project slot',
      evidence: 'Evidence for the pending project.',
      tech: [],
      pending: [],
    };
    const pendingFixture = TestBed.createComponent(ProjectCard);
    pendingFixture.componentRef.setInput('project', pending);
    pendingFixture.componentRef.setInput('expanded', true);
    await pendingFixture.whenStable();
    const element = pendingFixture.nativeElement as HTMLElement;

    expect(element.querySelector('.media-placeholder')).not.toBeNull();
    expect(element.querySelector('a[href]')).toBeNull();
    expect(element.querySelector('[data-pending]')).toBeNull();
  });

  it('renders a video when the project provides one', async () => {
    const withVideo: Project = {
      ...sample,
      imageUrl: undefined,
      videoUrl: 'https://example.com/demo.mp4',
      posterUrl: 'https://example.com/demo.jpg',
    };
    const videoFixture = TestBed.createComponent(ProjectCard);
    videoFixture.componentRef.setInput('project', withVideo);
    videoFixture.componentRef.setInput('expanded', true);
    await videoFixture.whenStable();
    const element = videoFixture.nativeElement as HTMLElement;
    const video = element.querySelector('video');

    expect(video?.getAttribute('src')).toBe(withVideo.videoUrl);
    expect(element.querySelector('.media-placeholder')).toBeNull();
    expect(video?.hasAttribute('controls')).toBe(false);
    expect(video?.hasAttribute('autoplay')).toBe(true);
    expect(video?.hasAttribute('loop')).toBe(true);
    expect((video as HTMLVideoElement).muted).toBe(true);
    expect((video as HTMLVideoElement).defaultMuted).toBe(true);
    expect(video?.hasAttribute('playsinline')).toBe(true);
    expect(video?.hasAttribute('disablepictureinpicture')).toBe(true);
    expect(video?.hasAttribute('disableremoteplayback')).toBe(true);
    expect(video?.getAttribute('preload')).toBe('auto');
    expect(video?.getAttribute('class')).toContain('object-contain');
    expect(video?.getAttribute('class')).not.toContain('object-cover');
    expect(element.textContent).not.toContain('Open video');
    expect(element.querySelector(`a[href="${withVideo.videoUrl}"]`)).toBeNull();
  });

  it('keeps the card summary visible and toggles only the demo panel', async () => {
    const collapsed = TestBed.createComponent(ProjectCard);
    collapsed.componentRef.setInput('project', sample);
    collapsed.componentRef.setInput('expanded', false);
    let toggled = 0;
    collapsed.componentInstance.toggled.subscribe(() => {
      toggled += 1;
    });
    await collapsed.whenStable();
    const element = collapsed.nativeElement as HTMLElement;
    const button = element.querySelector('button[aria-expanded]');

    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(button?.getAttribute('aria-controls')).toBe(`project-panel-${sample.id}`);
    expect(element.querySelector(`#project-panel-${sample.id}`)).toBeNull();
    expect(element.querySelector('[data-tech]')).not.toBeNull();
    button?.dispatchEvent(new Event('click'));
    expect(toggled).toBe(1);
  });

  it('renders Spanish labels when locale is Spanish', async () => {
    TestBed.inject(LocaleService).setLocale('es');
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Problema');
    expect(element.textContent).toContain('Mi rol');
    expect(element.textContent).toContain('Ver código');
  });
});
