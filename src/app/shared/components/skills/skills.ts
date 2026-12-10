import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { projectLabel, skillAbbreviation, skills } from '../../../core/data/skills';
import { LocaleService } from '../../../core/services/locale';
import { Skill, SkillArea, SkillTier } from '../../../core/models/skill';

interface AreaGroup {
  readonly area: SkillArea;
  readonly label: string;
  readonly skills: readonly Skill[];
}

const areaLabels: Readonly<Record<SkillArea, { es: string; en: string }>> = {
  languages: { es: 'Lenguajes', en: 'Languages' },
  frontend: { es: 'Frontend', en: 'Frontend' },
  backend: { es: 'Backend', en: 'Backend' },
  data: { es: 'Bases de datos', en: 'Databases' },
  tools: { es: 'Herramientas y testing', en: 'Tools & testing' },
};

const areaOrder: readonly SkillArea[] = ['languages', 'frontend', 'backend', 'data', 'tools'];

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  readonly locale = inject(LocaleService);

  readonly coreSkills = skills.filter((skill) => skill.tier === 'core');
  readonly proficientGroups = computed(() => this.groupByArea('proficient'));
  readonly exploringGroups = computed(() => this.groupByArea('exploring'));
  readonly everydaySkills = skills.filter((skill) => skill.tier === 'everyday');

  readonly collapsedCount =
    skills.filter((skill) => skill.tier === 'exploring').length + this.everydaySkills.length;

  readonly skillAbbreviation = skillAbbreviation;
  readonly projectLabel = projectLabel;

  copy(es: string, en: string): string {
    return this.locale.locale() === 'es' ? es : en;
  }

  private groupByArea(tier: SkillTier): readonly AreaGroup[] {
    const lang = this.locale.locale();
    return areaOrder
      .map((area) => ({
        area,
        label: areaLabels[area][lang],
        skills: skills.filter((skill) => skill.tier === tier && skill.area === area),
      }))
      .filter((group) => group.skills.length > 0);
  }
}
