import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

@Component({
  selector: 'app-manutencao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manutencao.component.html',
  styleUrls: ['./manutencao.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ManutencaoComponent implements OnInit {
  manutencoes: any[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formData: any = { maquina: '', descricao: '', data: '', status: '', valor: '' };
  editingId: number | null = null;
  CONFIG = CONFIG;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadManutencoes();
  }

  loadManutencoes(): void {
    this.loading = true;
    this.apiService.getManutencoes().subscribe({
      next: (data) => {
        this.manutencoes = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao carregar manutenções';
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
      this.formData = { maquina: '', descricao: '', data: '', status: '', valor: '' };
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  saveManutencao(): void {
    const saveOp = this.editingId
      ? this.apiService.updateManutencao(this.editingId, this.formData)
      : this.apiService.createManutencao(this.formData);

    saveOp.subscribe({
      next: () => {
        this.loadManutencoes();
        this.closeForm();
      },
      error: () => this.error = 'Erro ao salvar'
    });
  }

  deleteManutencao(id: number): void {
    if (confirm('Tem certeza?')) {
      this.apiService.deleteManutencao(id).subscribe({
        next: () => this.loadManutencoes(),
        error: () => this.error = 'Erro ao deletar'
      });
    }
  }

  getStatusColor(status: string): string {
    return (CONFIG.COLORS as Record<string, string>)[status] || '#666';
  }
}
