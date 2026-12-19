import {Routes} from '@angular/router';
import {Home} from './pages/home/home';
import {Login} from './pages/login/login';
import {Register} from './pages/register/register';
import {ForgotPassword} from './pages/forgot-password/forgot-password';
import {ConfirmPassword} from './pages/forgot-password/confirm-password/confirm-password';
import {Pets} from './pages/pets/pets';
import {Profile} from './pages/profile/profile';
import {Appointments} from './pages/appointments/appointments';
import {NotFound} from './pages/not-found/not-found';
import {loggedInRedirectGuard} from './services/logged-in-redirect.guard';
import {authGuard} from './services/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    canActivate: [loggedInRedirectGuard],
  },

  {
    path: 'login',
    component: Login,
  },

  {
    path: 'register',
    component: Register,
  },

  {
    path: 'forgot-password',
    component: ForgotPassword,
  },
  {
    path: 'confirm-password',
    component: ConfirmPassword,
  },
  {
    path: 'pets',
    component: Pets,
    canActivate: [authGuard],
  },
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard],
  },
  {
    path: 'appointments',
    component: Appointments,
    canActivate: [authGuard],
  },
  {
    path: '**',
    component: NotFound,
  }
];
