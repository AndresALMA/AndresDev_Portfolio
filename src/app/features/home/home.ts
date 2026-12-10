import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { profilePhotoUrl } from '../../core/data/profile';
import { skills } from '../../core/data/skills';
import { LocaleService } from '../../core/services/locale';
import { ProjectCatalog } from '../../core/services/project-catalog';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { Skills } from '../../shared/components/skills/skills';
import { EngineeringShowcase } from '../../shared/components/engineering-showcase/engineering-showcase';

@Component({
  selector: 'app-home',
  imports: [ProjectCard, Skills, EngineeringShowcase],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly catalog = inject(ProjectCatalog);
  private readonly destroyRef = inject(DestroyRef);
  readonly locale = inject(LocaleService);

  readonly profilePhotoUrl = profilePhotoUrl;
  readonly featuredProjects = computed(() => this.catalog.projects().slice(0, 3));
  readonly heroTechGrid = skills.filter((skill) => Boolean(skill.logo)).slice(0, 8);
  readonly marqueeSkills = skills.filter((skill) => Boolean(skill.logo));
  readonly expandedIndex = signal<number | null>(0);

  ngOnInit(): void {
    this.catalog.load().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }

  toggleProject(index: number): void {
    this.expandedIndex.update((current) => (current === index ? null : index));
  }
}
