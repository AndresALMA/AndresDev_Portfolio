import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'AndresDev | Portfolio',
    loadComponent: () => import('./features/home/home').then((module) => module.Home),
  },
  {
    path: 'lab',
    title: 'Projects Lab | AndresDev',
    loadComponent: () =>
      import('./features/lab/projects-lab').then((module) => module.ProjectsLab),
  },
  { path: '**', redirectTo: '' },
];
