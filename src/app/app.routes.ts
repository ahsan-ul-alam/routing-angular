import { Routes } from '@angular/router';
import { About } from './about/about';
import { Project } from './project/project';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'project', component: Project },
];
