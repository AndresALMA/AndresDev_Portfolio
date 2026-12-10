import {
  Component,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';

import { skillById } from '../../../core/data/skills';
import { LocaleService } from '../../../core/services/locale';
import { Project } from '../../../core/models/project';

interface CardTheme {
  readonly cardBg: string;
  readonly headerBg: string;
  readonly stickyClass: string;
  readonly accentPill: string;
  readonly statusLabel: string;
}

const CARD_THEMES: readonly CardTheme[] = [
  {
    cardBg: 'bg-[#170B2F]',
    headerBg: 'bg-gradient-to-br from-[#7C3AED] to-[#170B2F]',
    stickyClass: 'sticky top-20 sm:top-24 z-10',
    accentPill: 'text-purple-300',
    statusLabel: 'WebSocket STOMP',
  },
  {
    cardBg: 'bg-[#022019]',
    headerBg: 'bg-gradient-to-br from-[#059669] to-[#022019]',
    stickyClass: 'sticky top-24 sm:top-32 z-20',
    accentPill: 'text-emerald-300',
    statusLabel: 'Redis 24h TTL',
  },
  {
    cardBg: 'bg-[#081326]',
    headerBg: 'bg-gradient-to-br from-[#1D4ED8] to-[#081326]',
    stickyClass: 'sticky top-28 sm:top-40 z-30',
    accentPill: 'text-cyan-300',
    statusLabel: 'Neo4j Cypher',
  },
];

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  private readonly destroyRef = inject(DestroyRef);
  readonly locale = inject(LocaleService);

  readonly project = input.required<Project>();
  readonly index = input(0);
  readonly expanded = input(false);
  readonly toggled = output<void>();

  readonly demoVideo = viewChild<ElementRef<HTMLVideoElement>>('demoVideo');
  readonly skillById = skillById;

  readonly theme = computed(() => CARD_THEMES[this.index() % CARD_THEMES.length]);

  readonly displayUrl = computed(() => {
    const raw = this.project().url;
    if (!raw) {
      return '';
    }
    return raw.replace(/^https?:\/\//, '');
  });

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

  toggle(): void {
    this.toggled.emit();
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
