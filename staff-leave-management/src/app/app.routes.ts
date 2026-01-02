import { Routes } from '@angular/router';
import { Layout } from './components/layouts/layout/layout';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/auth/login/login')
        .then(m => m.Login)
  },
   {
    path: 'register',
    loadComponent: () =>
      import('./components/auth/register/register')
        .then(m => m.Register)
  },
   {
    path: 'hod',
    component: Layout,
    children: [
      { path: 'dashboard', loadComponent: () => import('./components/hod/hod-dashboard/hod-dashboard').then(m => m.HodDashboard) },
      { path: 'staff', loadComponent: () => import('./components/hod/staff-management/staff-management').then(m => m.StaffManagement) },
      { path: 'leaves', loadComponent: () => import('./components/hod/leave-management/leave-management').then(m => m.LeaveManagement) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  {
    path: 'staff',
    component: Layout,
    children: [
      { path: 'dashboard', loadComponent: () => import('./components/staff/staff-dashboard/staff-dashboard').then(m => m.StaffDashboard) },
      { path: 'leaves', loadComponent: () => import('./components/staff/staff-leave-management/staff-leave-management').then(m => m.StaffLeaveManagement) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
