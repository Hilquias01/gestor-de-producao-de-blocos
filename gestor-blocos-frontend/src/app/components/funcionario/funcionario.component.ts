import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

@Component({
  selector: 'app-funcionario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './funcionario.component.html',
  styleUrls: ['./funcionario.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FuncionarioComponent implements OnInit {
  funcionarios: any[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formData: any = { nome: '', cargo: '', ativo: true };
  editingId: number | null = null;
  CONFIG = CONFIG;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadFuncionarios();
  }

  loadFuncionarios(): void {
    this.loading = true;
    this.error = null;
    this.apiService.getFuncionarios().subscribe({
      next: (data) => {
        this.funcionarios = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'Erro ao carregar funcionários';
        this.loading = false;
        this.cdr.markForCheck();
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
      this.formData = { nome: '', cargo: '', ativo: true };
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.formData = { nome: '', cargo: '', ativo: true };
    this.cdr.markForCheck();
  }

  saveFuncionario(): void {
    if (!this.formData.nome) {
      this.error = 'Nome é obrigatório';
      return;
    }

    const saveOperation = this.editingId
      ? this.apiService.updateFuncionario(this.editingId, this.formData)
      : this.apiService.createFuncionario(this.formData);

    saveOperation.subscribe({
      next: () => {
        this.loadFuncionarios();
        this.closeForm();
      },
      error: (err) => {
        this.error = 'Erro ao salvar funcionário';
        this.cdr.markForCheck();
      }
    });
  }

  deleteFuncionario(id: number): void {
    if (confirm('Tem certeza que deseja deletar?')) {
      this.apiService.deleteFuncionario(id).subscribe({
        next: () => {
          this.loadFuncionarios();
        },
        error: (err) => {
          this.error = 'Erro ao deletar funcionário';
          this.cdr.markForCheck();
        }
      });
    }
  }

  trackByFuncionarioId(index: number, item: any): number {
    return item.id;
  }
}
