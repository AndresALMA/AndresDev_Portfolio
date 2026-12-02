import { ChangeDetectionStrategy, Component } from '@angular/core';

import { projectLabel, skillAbbreviation, skills } from '../../../core/data/skills';
import { Skill, SkillArea, SkillTier } from '../../../core/models/skill';

interface AreaGroup {
  readonly area: SkillArea;
  readonly label: string;
  readonly skills: readonly Skill[];
}

const areaLabels: Readonly<Record<SkillArea, string>> = {
  languages: 'Lenguajes',
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Bases de datos',
  tools: 'Herramientas y testing',
};

const areaOrder: readonly SkillArea[] = ['languages', 'frontend', 'backend', 'data', 'tools'];

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  readonly coreSkills = skills.filter((skill) => skill.tier === 'core');
  readonly proficientGroups = this.groupByArea('proficient');
  readonly exploringGroups = this.groupByArea('exploring');
  readonly everydaySkills = skills.filter((skill) => skill.tier === 'everyday');

  readonly collapsedCount =
    this.exploringGroups.reduce((total, group) => total + group.skills.length, 0) +
    this.everydaySkills.length;

  readonly skillAbbreviation = skillAbbreviation;
  readonly projectLabel = projectLabel;

  private groupByArea(tier: SkillTier): readonly AreaGroup[] {
    return areaOrder
      .map((area) => ({
        area,
        label: areaLabels[area],
        skills: skills.filter((skill) => skill.tier === tier && skill.area === area),
      }))
      .filter((group) => group.skills.length > 0);
  }
}
