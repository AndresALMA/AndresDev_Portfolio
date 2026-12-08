export type ProjectUrl = string;

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly evidence: string;
  readonly problem?: string;
  readonly role?: string;
  readonly nextImprovement?: string;
  readonly tech: readonly string[];
  readonly pending: readonly string[];
  readonly url?: ProjectUrl;
  readonly imageUrl?: ProjectUrl;
  readonly videoUrl?: ProjectUrl;
  readonly posterUrl?: ProjectUrl;
  // Presentation metadata for the Art Deco accordion (content stays the real
  // portfolio data; these fields only describe how it is displayed).
  readonly indexLabel?: string;
  readonly category?: string;
  readonly statusBadge?: string;
  readonly stackLabel?: string;
  readonly subtitle?: string;
  readonly metaRight?: string;
  readonly highlights?: readonly string[];
  readonly icon?: string;
  readonly liveUrl?: ProjectUrl;
}

export type ProjectCatalogStatus = 'loading' | 'ready' | 'failed';

export interface ProjectCatalogError {
  readonly code: 'catalog-load-failed' | 'catalog-invalid';
  readonly message: string;
}

export interface ProjectCatalogState {
  readonly status: ProjectCatalogStatus;
  readonly error: ProjectCatalogError | null;
}
