import { skills } from './skills';

describe('skills catalog', () => {
  it('assigns every skill to one of the five evidenced areas and one tier', () => {
    const areas = ['languages', 'frontend', 'backend', 'data', 'tools'];
    const tiers = ['core', 'proficient', 'exploring', 'everyday'];

    for (const skill of skills) {
      expect(areas).toContain(skill.area);
      expect(tiers).toContain(skill.tier);
    }
  });

  it('keeps a small, evidenced core stack', () => {
    const core = skills.filter((skill) => skill.tier === 'core');

    expect(core.length).toBeGreaterThanOrEqual(5);
    expect(core.length).toBeLessThanOrEqual(8);
    expect(core.every((skill) => (skill.projects?.length ?? 0) > 0)).toBe(true);
  });

  it('keeps skill ids unique', () => {
    const ids = skills.map((skill) => skill.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('links skills only to known project ids', () => {
    const knownProjects = ['tcg-pokemon', 'tcg-pokemon-store', 'skingraph', 'portfolio'];

    for (const skill of skills) {
      for (const projectId of skill.projects ?? []) {
        expect(knownProjects).toContain(projectId);
      }
    }
  });
});
