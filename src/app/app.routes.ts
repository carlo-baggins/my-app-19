import { Routes } from '@angular/router';
import HomeComponent from './page/home/home.component';
import UserComponent from './page/user/user.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'user',
    component: UserComponent,
  },
];
