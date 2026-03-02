import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

@Component({
  selector: 'app-clima',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clima.component.html',
  styleUrls: ['./clima.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClimaComponent implements OnInit {
  climas: any[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formData: any = { data: '', condicaoManha: '', condicaoTarde: '', temperatura: '' };
  editingId: number | null = null;
  CONFIG = CONFIG;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadClimas();
  }

  loadClimas(): void {
    this.loading = true;
    this.apiService.getClimas().subscribe({
      next: (data) => {
        this.climas = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao carregar condições climáticas';
        this.loading = false;
      }
    });
  }

  openForm(item?: any): void {
    this.showForm = true;
    if (item) {
      this.editingId = item.id;
      this.formData = { ...item };
    } else {
      this.editingId = null;
      this.formData = { data: '', condicaoManha: '', condicaoTarde: '', temperatura: '' };
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  saveClima(): void {
    const saveOp = this.editingId
      ? this.apiService.updateClima(this.editingId, this.formData)
      : this.apiService.createClima(this.formData);

    saveOp.subscribe({
      next: () => {
        this.loadClimas();
        this.closeForm();
      },
      error: () => this.error = 'Erro ao salvar'
    });
  }

  deleteClima(id: number): void {
    if (confirm('Tem certeza?')) {
      this.apiService.deleteClima(id).subscribe({
        next: () => this.loadClimas(),
        error: () => this.error = 'Erro ao deletar'
      });
    }
  }
}
