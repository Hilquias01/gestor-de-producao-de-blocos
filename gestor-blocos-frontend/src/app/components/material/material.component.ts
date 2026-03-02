import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

@Component({
  selector: 'app-material',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './material.component.html',
  styleUrls: ['./material.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MaterialComponent implements OnInit {
  materiais: any[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formData: any = { tipo: '', quantidade: '', unidade: '', minimo: '' };
  editingId: number | null = null;
  CONFIG = CONFIG;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadMateriais();
  }

  loadMateriais(): void {
    this.loading = true;
    this.apiService.getMateriais().subscribe({
      next: (data) => {
        this.materiais = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao carregar materiais';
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
      this.formData = { tipo: '', quantidade: '', unidade: '', minimo: '' };
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  saveMaterial(): void {
    const saveOp = this.editingId
      ? this.apiService.updateMaterial(this.editingId, this.formData)
      : this.apiService.createMaterial(this.formData);

    saveOp.subscribe({
      next: () => {
        this.loadMateriais();
        this.closeForm();
      },
      error: () => this.error = 'Erro ao salvar'
    });
  }

  deleteMaterial(id: number): void {
    if (confirm('Tem certeza?')) {
      this.apiService.deleteMaterial(id).subscribe({
        next: () => this.loadMateriais(),
        error: () => this.error = 'Erro ao deletar'
      });
    }
  }
}
