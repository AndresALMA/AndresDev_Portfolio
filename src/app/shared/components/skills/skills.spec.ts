import { ComponentFixture, TestBed } from '@angular/core/testing';

import { skills } from '../../../core/data/skills';
import { Skills } from './skills';

describe('Skills', () => {
  let fixture: ComponentFixture<Skills>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('renders every core technology as a prominent card with project evidence', () => {
    const coreCards = element.querySelectorAll('[data-core-skill]');
    const coreSkills = skills.filter((skill) => skill.tier === 'core');
    const text = element.textContent ?? '';

    expect(coreCards.length).toBe(coreSkills.length);
    expect(coreSkills.length).toBeGreaterThanOrEqual(5);
    expect(coreSkills.length).toBeLessThanOrEqual(8);
    expect(text).toContain('TypeScript');
    expect(text).toContain('Spring Boot');
    expect(text).toContain('PostgreSQL');
    expect(text).toContain('TCG Pokemon');
  });

  it('renders proficient skills as chips grouped by area', () => {
    const text = element.textContent ?? '';
    const proficientChips = element.querySelectorAll('[data-skill-chip]');

    expect(proficientChips.length).toBeGreaterThan(0);
    expect(text).toContain('RxJS');
    expect(text).toContain('JUnit 5');
    expect(text).toContain('Playwright');
  });

  it('keeps exploring and everyday tooling inside a collapsed details element', () => {
    const details = element.querySelector('details');

    expect(details).not.toBeNull();
    expect(details!.hasAttribute('open')).toBe(false);

    const text = details!.textContent ?? '';
    expect(text).toContain('Cassandra');
    expect(text).toContain('Visual Studio Code');
    expect(text).toContain('Git');
  });

  it('no longer renders the legacy animated logo carousel', () => {
    expect(element.querySelector('.animate-logo-scroll')).toBeNull();
    expect(element.querySelector('button')).toBeNull();
    expect(element.querySelector('app-skills-carousel')).toBeNull();
  });
});
