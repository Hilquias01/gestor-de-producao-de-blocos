import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

@Component({
  selector: 'app-producao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producao.component.html',
  styleUrls: ['./producao.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProducaoComponent implements OnInit {
  producoes: any[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formData: any = { data: '', quantidade: '', turno: '', observacoes: '' };
  editingId: number | null = null;
  CONFIG = CONFIG;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProducoes();
  }

  loadProducoes(): void {
    this.loading = true;
    this.error = null;
    this.apiService.getProducoes().subscribe({
      next: (data) => {
        this.producoes = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar produções';
        this.loading = false;
        console.error(err);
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
      this.formData = { data: '', quantidade: '', turno: '', observacoes: '' };
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.formData = { data: '', quantidade: '', turno: '', observacoes: '' };
  }

  saveProducao(): void {
    if (!this.formData.data || !this.formData.quantidade || !this.formData.turno) {
      this.error = 'Preencha todos os campos obrigatórios';
      return;
    }

    const saveOperation = this.editingId
      ? this.apiService.updateProducao(this.editingId, this.formData)
      : this.apiService.createProducao(this.formData);

    saveOperation.subscribe({
      next: () => {
        this.loadProducoes();
        this.closeForm();
      },
      error: (err) => {
        this.error = 'Erro ao salvar produção';
        console.error(err);
      }
    });
  }

  deleteProducao(id: number): void {
    if (confirm('Tem certeza que deseja deletar?')) {
      this.apiService.deleteProducao(id).subscribe({
        next: () => {
          this.loadProducoes();
        },
        error: (err) => {
          this.error = 'Erro ao deletar produção';
          console.error(err);
        }
      });
    }
  }
}
