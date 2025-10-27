import { Routes } from '@angular/router';
import { IndexComponent } from './idss-post/index/index.component';
import { ViewComponent } from './idss-post/view/view.component';
import { CreateComponent } from './idss-post/create/create.component';
import { EditComponent } from './idss-post/edit/edit.component';

export const routes: Routes = [
  { path: '', redirectTo: 'post/index', pathMatch: 'full' },
  { path: 'post', redirectTo: 'post/index', pathMatch: 'full' },
  { path: 'post/index', component: IndexComponent },
  { path: 'post/:id/view', component: ViewComponent },
  { path: 'post/create', component: CreateComponent },
  { path: 'post/:id/edit', component: EditComponent },
];
