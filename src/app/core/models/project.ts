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
