export type SkillArea = 'languages' | 'frontend' | 'backend' | 'data' | 'tools';

/**
 * Signal tiers, strongest first:
 * - `core`: the 6-8 technologies that define the profile and appear in the best projects.
 * - `proficient`: proven supporting technologies shown as a scannable grid.
 * - `exploring`: currently learning, shown behind a collapsible.
 * - `everyday`: table-stakes tooling (Git, editors) that must not compete with the core.
 */
export type SkillTier = 'core' | 'proficient' | 'exploring' | 'everyday';

export interface Skill {
  readonly id: string;
  readonly name: string;
  readonly area: SkillArea;
  readonly tier: SkillTier;
  readonly logo?: string;
  readonly projects?: readonly string[];
}
