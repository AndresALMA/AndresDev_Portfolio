import { Component, DestroyRef, ElementRef, afterRenderEffect, inject, input, viewChild } from '@angular/core';

import { skillAbbreviation, skillById } from '../../../core/data/skills';
import { Project } from '../../../core/models/project';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  private readonly destroyRef = inject(DestroyRef);

  readonly project = input.required<Project>();
  readonly demoVideo = viewChild<ElementRef<HTMLVideoElement>>('demoVideo');
  readonly skillById = skillById;
  readonly skillAbbreviation = skillAbbreviation;

  constructor() {
    let observer: IntersectionObserver | undefined;

    afterRenderEffect(() => {
      const video = this.demoVideo()?.nativeElement;
      if (!video) {
        return;
      }

      void this.playVideo(video);

      if (typeof IntersectionObserver !== 'undefined' && !observer) {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              void this.playVideo(video);
            }
          },
          { threshold: 0.15 },
        );
        observer.observe(video);
      }
    });

    this.destroyRef.onDestroy(() => observer?.disconnect());
  }

  async playVideo(video: HTMLVideoElement): Promise<void> {
    video.muted = true;
    video.defaultMuted = true;

    if (!video.paused || typeof video.play !== 'function') {
      return;
    }

    try {
      await video.play();
    } catch {
      // Browser autoplay policy (e.g. iOS Low Power Mode) or unimplemented test DOM media playback.
    }
  }
}
