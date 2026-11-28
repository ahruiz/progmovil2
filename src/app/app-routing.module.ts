import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'users/form',
    loadChildren: () => import('./users/form/form.module').then(m => m.FormPageModule)
  },
  {
    path: 'users/list',
    loadChildren: () => import('./users/list/list.module').then(m => m.ListPageModule)
  },
  {
    path: 'users/home',
    loadChildren: () => import('./users/home/home.module').then(m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'users/home',
    pathMatch: 'full'
  },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
