import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { title: 'Dashboard' }
  },
  {
    path: 'producao',
    loadComponent: () => import('./components/producao/producao.component').then(m => m.ProducaoComponent),
    data: { title: 'Produção' }
  },
  {
    path: 'funcionario',
    loadComponent: () => import('./components/funcionario/funcionario.component').then(m => m.FuncionarioComponent),
    data: { title: 'Funcionários' }
  },
  {
    path: 'attendance',
    loadComponent: () => import('./components/attendance/attendance.component').then(m => m.AttendanceComponent),
    data: { title: 'Presença' }
  },
  {
    path: 'material',
    loadComponent: () => import('./components/material/material.component').then(m => m.MaterialComponent),
    data: { title: 'Material' }
  },
  {
    path: 'manutencao',
    loadComponent: () => import('./components/manutencao/manutencao.component').then(m => m.ManutencaoComponent),
    data: { title: 'Manutenção' }
  },
  {
    path: 'clima',
    loadComponent: () => import('./components/clima/clima.component').then(m => m.ClimaComponent),
    data: { title: 'Clima' }
  },
  {
    path: 'relatorios',
    loadComponent: () => import('./components/relatorios/relatorios.component').then(m => m.RelatoriosComponent),
    data: { title: 'Relatórios' }
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
