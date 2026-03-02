import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  loading = false;
  error: string | null = null;
  stats: any = {
    totalProducoes: 0,
    totalFuncionarios: 0,
    totalMateriais: 0,
    totalManutencoes: 0
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.error = null;

    // Carrega estatísticas de todos os módulos
    Promise.all([
      this.apiService.getProducoes().toPromise(),
      this.apiService.getFuncionarios().toPromise(),
      this.apiService.getMateriais().toPromise(),
      this.apiService.getManutencoes().toPromise()
    ])
    .then(([producoes, funcionarios, materiais, manutencoes]) => {
      this.stats = {
        totalProducoes: producoes?.length || 0,
        totalFuncionarios: funcionarios?.length || 0,
        totalMateriais: materiais?.length || 0,
        totalManutencoes: manutencoes?.length || 0
      };
      this.loading = false;
    })
    .catch(err => {
      this.error = 'Erro ao carregar estatísticas';
      this.loading = false;
      console.error(err);
    });
  }
}
