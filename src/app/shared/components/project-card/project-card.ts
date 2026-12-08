import { Component, ElementRef, afterRenderEffect, input, viewChild } from '@angular/core';

import { skillAbbreviation, skillById } from '../../../core/data/skills';
import { Project } from '../../../core/models/project';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly demoVideo = viewChild<ElementRef<HTMLVideoElement>>('demoVideo');
  readonly skillById = skillById;
  readonly skillAbbreviation = skillAbbreviation;

  constructor() {
    afterRenderEffect(() => {
      const video = this.demoVideo()?.nativeElement;
      if (video) {
        void this.playVideo(video);
      }
    });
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
      // Browser autoplay policy or unimplemented test DOM media playback.
    }
  }
}
