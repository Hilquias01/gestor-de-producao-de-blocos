import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AttendanceComponent implements OnInit {
  attendances: any[] = [];
  funcionarios: any[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formData: any = { employeeName: '', status: '', date: '' };
  editingId: number | null = null;
  CONFIG = CONFIG;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadAttendances();
    this.loadFuncionarios();
  }

  loadFuncionarios(): void {
    this.apiService.getFuncionarios().subscribe({
      next: (data) => {
        this.funcionarios = data;
      },
      error: () => {
        console.log('Erro ao carregar funcionários');
      }
    });
  }

  loadAttendances(): void {
    this.loading = true;
    this.apiService.getAttendances().subscribe({
      next: (data) => {
        this.attendances = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao carregar presenças';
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
      this.formData = { employeeName: '', status: '', date: '' };
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
  }

  saveAttendance(): void {
    const saveOp = this.editingId
      ? this.apiService.updateAttendance(this.editingId, this.formData)
      : this.apiService.createAttendance(this.formData);

    saveOp.subscribe({
      next: () => {
        this.loadAttendances();
        this.closeForm();
      },
      error: () => {
        this.error = 'Erro ao salvar presença';
      }
    });
  }

  deleteAttendance(id: number): void {
    if (confirm('Tem certeza?')) {
      this.apiService.deleteAttendance(id).subscribe({
        next: () => this.loadAttendances(),
        error: () => this.error = 'Erro ao deletar'
      });
    }
  }

  getStatusColor(status: string): string {
    return (CONFIG.COLORS as Record<string, string>)[status] || '#666';
  }
}
