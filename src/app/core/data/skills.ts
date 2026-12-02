import { Skill } from '../models/skill';

/**
 * Presentation order matters: the component renders `core` first, then the
 * `proficient` and `exploring` grids grouped by area, and `everyday` last.
 */
export const skills: readonly Skill[] = [
  // Core stack: the technologies that define the profile and back the best projects.
  { id: 'typescript', name: 'TypeScript', area: 'languages', tier: 'core', logo: 'typescript.svg', projects: ['tcg-pokemon', 'skingraph', 'portfolio'] },
  { id: 'java', name: 'Java 21', area: 'languages', tier: 'core', logo: 'java.svg', projects: ['tcg-pokemon'] },
  { id: 'angular', name: 'Angular 21', area: 'frontend', tier: 'core', logo: 'angular.svg', projects: ['tcg-pokemon', 'portfolio'] },
  { id: 'tailwind', name: 'Tailwind CSS', area: 'frontend', tier: 'core', logo: 'tailwindcss.svg', projects: ['tcg-pokemon', 'tcg-pokemon-store', 'skingraph', 'portfolio'] },
  { id: 'spring', name: 'Spring Boot', area: 'backend', tier: 'core', logo: 'springboot.svg', projects: ['tcg-pokemon'] },
  { id: 'postgres', name: 'PostgreSQL', area: 'data', tier: 'core', logo: 'postgresql.svg', projects: ['tcg-pokemon'] },

  // Proficient: proven supporting technologies, shown as a scannable chip grid.
  { id: 'rxjs', name: 'RxJS', area: 'frontend', tier: 'proficient', logo: 'rxjs.svg', projects: ['tcg-pokemon', 'portfolio'] },
  { id: 'zod', name: 'Zod', area: 'frontend', tier: 'proficient', logo: 'zod.svg', projects: ['tcg-pokemon'] },
  { id: 'express', name: 'Express', area: 'backend', tier: 'proficient', projects: ['tcg-pokemon-store'] },
  { id: 'jpa', name: 'JPA / Hibernate', area: 'backend', tier: 'proficient', logo: 'hibernate.svg', projects: ['tcg-pokemon'] },
  { id: 'websocket', name: 'WebSocket', area: 'backend', tier: 'proficient', projects: ['tcg-pokemon'] },
  { id: 'advanced-sql', name: 'Consultas SQL avanzadas', area: 'data', tier: 'proficient' },
  { id: 'flyway', name: 'Flyway', area: 'data', tier: 'proficient', logo: 'flyway.svg', projects: ['tcg-pokemon'] },
  { id: 'neo4j', name: 'Neo4j', area: 'data', tier: 'proficient', logo: 'neo4j.svg', projects: ['skingraph'] },
  { id: 'node', name: 'Node.js', area: 'tools', tier: 'proficient', logo: 'nodejs.svg', projects: ['tcg-pokemon-store', 'portfolio'] },
  { id: 'vercel', name: 'Vercel', area: 'tools', tier: 'proficient', logo: 'vercel.svg', projects: ['portfolio'] },
  { id: 'vitest', name: 'Vitest', area: 'tools', tier: 'proficient', logo: 'vitest.svg', projects: ['portfolio'] },
  { id: 'maven', name: 'Maven', area: 'tools', tier: 'proficient', logo: 'maven.svg', projects: ['tcg-pokemon'] },
  { id: 'junit', name: 'JUnit 5', area: 'tools', tier: 'proficient', logo: 'junit.svg', projects: ['tcg-pokemon'] },
  { id: 'jacoco', name: 'JaCoCo', area: 'tools', tier: 'proficient', projects: ['tcg-pokemon'] },
  { id: 'playwright', name: 'Playwright', area: 'tools', tier: 'proficient', projects: ['tcg-pokemon', 'skingraph'] },

  // Exploring: currently learning, kept behind the collapsible.
  { id: 'csharp', name: 'C#', area: 'languages', tier: 'exploring' },
  { id: 'gsap', name: 'GSAP', area: 'frontend', tier: 'exploring', projects: ['tcg-pokemon'] },
  { id: 'next', name: 'Next.js', area: 'frontend', tier: 'exploring', logo: 'nextjs.svg', projects: ['skingraph'] },
  { id: 'react', name: 'React', area: 'frontend', tier: 'exploring', logo: 'react.svg', projects: ['skingraph', 'tcg-pokemon-store'] },
  { id: 'shadcn', name: 'shadcn/ui', area: 'frontend', tier: 'exploring', projects: ['skingraph'] },
  { id: 'framer-motion', name: 'Framer Motion', area: 'frontend', tier: 'exploring', projects: ['skingraph', 'tcg-pokemon-store'] },
  { id: 'three', name: 'Three.js', area: 'frontend', tier: 'exploring', projects: ['skingraph'] },
  { id: 'springdoc', name: 'springdoc-openapi', area: 'backend', tier: 'exploring', projects: ['tcg-pokemon'] },
  { id: 'h2', name: 'H2', area: 'data', tier: 'exploring', logo: 'h2.svg', projects: ['tcg-pokemon'] },
  { id: 'cytoscape', name: 'Cytoscape', area: 'data', tier: 'exploring', logo: 'cytoscape.svg' },
  { id: 'mongodb', name: 'MongoDB', area: 'data', tier: 'exploring', logo: 'mongodb.svg', projects: ['tcg-pokemon-store'] },
  { id: 'redis', name: 'Redis', area: 'data', tier: 'exploring', logo: 'redis.svg', projects: ['tcg-pokemon-store'] },
  { id: 'cassandra', name: 'Cassandra', area: 'data', tier: 'exploring' },
  { id: 'vite', name: 'Vite', area: 'tools', tier: 'exploring', projects: ['tcg-pokemon-store'] },
  { id: 'mockito', name: 'Mockito', area: 'tools', tier: 'exploring' },
  { id: 'docker', name: 'Docker', area: 'tools', tier: 'exploring', projects: ['tcg-pokemon'] },
  { id: 'testcontainers', name: 'Testcontainers', area: 'tools', tier: 'exploring', projects: ['tcg-pokemon'] },

  // Everyday: table-stakes tooling, buried so it never competes with the core.
  { id: 'git', name: 'Git', area: 'tools', tier: 'everyday', logo: 'git.svg', projects: ['tcg-pokemon', 'skingraph', 'portfolio'] },
  { id: 'github', name: 'GitHub', area: 'tools', tier: 'everyday', logo: 'github.svg', projects: ['portfolio'] },
  { id: 'npm', name: 'npm', area: 'tools', tier: 'everyday', logo: 'npm.svg', projects: ['portfolio'] },
  { id: 'intellij', name: 'IntelliJ IDEA', area: 'tools', tier: 'everyday' },
  { id: 'vscode', name: 'Visual Studio Code', area: 'tools', tier: 'everyday' },
];

export const skillById: ReadonlyMap<string, Skill> = new Map(skills.map((skill) => [skill.id, skill]));

const projectLabels: Readonly<Record<string, string>> = {
  'tcg-pokemon': 'TCG Pokemon',
  'tcg-pokemon-store': 'TCG Pokemon Store',
  skingraph: 'SkinGraph',
  portfolio: 'Portfolio',
};

/** Human-readable label for a project id used as skill evidence. */
export function projectLabel(projectId: string): string {
  return projectLabels[projectId] ?? projectId;
}

const abbreviations: Readonly<Record<string, string>> = {
  mockito: 'Mo',
  jacoco: 'JC',
  websocket: 'WS',
  gsap: 'Gs',
  shadcn: 'Sh',
  'framer-motion': 'Fm',
  three: '3D',
  springdoc: 'Oa',
  'advanced-sql': 'SQ',
  intellij: 'IJ',
  vscode: 'VS',
  playwright: 'Pl',
  docker: 'Dk',
  testcontainers: 'Tc',
  express: 'Ex',
  vite: 'Vt',
};

export function skillAbbreviation(skill: Skill): string {
  return abbreviations[skill.id] ?? skill.name.slice(0, 2);
}
