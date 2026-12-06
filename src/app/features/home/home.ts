import { Component, DestroyRef, OnInit, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { profilePhotoUrl } from '../../core/data/profile';
import { ProjectCatalog } from '../../core/services/project-catalog';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { Skills } from '../../shared/components/skills/skills';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProjectCard, Skills],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly catalog = inject(ProjectCatalog);
  private readonly destroyRef = inject(DestroyRef);

  readonly profilePhotoUrl = profilePhotoUrl;
  readonly featuredProjects = computed(() => this.catalog.projects().slice(0, 3));

  ngOnInit(): void {
    this.catalog.load().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }
}
