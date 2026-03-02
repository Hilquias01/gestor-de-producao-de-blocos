import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, CONFIG } from '../../services/api.service';

type ReportType =
  | 'presenca'
  | 'producao_total'
  | 'producao_turno'
  | 'produtividade'
  | 'dias_baixa_presenca'
  | 'dias_baixa_producao'
  | 'problemas_combinados'
  | 'funcionario';

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relatorios.component.html',
  styleUrls: ['./relatorios.component.css']
})
export class RelatoriosComponent implements OnInit {
  CONFIG = CONFIG;

  reportType: ReportType = 'presenca';
  inicio = '';
  fim = '';

  turno = 'manhã';
  percentual = 0.3;
  quantidade = 50;
  percentualFaltas = 0.3;
  producaoMin = 50;
  nomeFuncionario = '';

  result: any = null;
  loading = false;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.setDefaultDates();
    this.runReport();
  }

  private setDefaultDates(): void {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - 7);

    const toIso = (d: Date) => d.toISOString().slice(0, 10);
    this.inicio = toIso(start);
    this.fim = toIso(today);
  }

  runReport(): void {
    this.loading = true;
    this.error = null;
    this.result = null;

    if (!this.inicio || !this.fim) {
      this.error = 'Informe o período (início e fim).';
      this.loading = false;
      return;
    }

    let request$;

    switch (this.reportType) {
      case 'presenca':
        request$ = this.apiService.getResumoPresenca(this.inicio, this.fim);
        break;
      case 'producao_total':
        request$ = this.apiService.getProducaoTotal(this.inicio, this.fim);
        break;
      case 'producao_turno':
        request$ = this.apiService.getProducaoPorTurno(this.inicio, this.fim, this.turno);
        break;
      case 'produtividade':
        request$ = this.apiService.getAnaliseProdutividade(this.inicio, this.fim);
        break;
      case 'dias_baixa_presenca':
        request$ = this.apiService.getDiasBaixaPresenca(this.inicio, this.fim, this.percentual);
        break;
      case 'dias_baixa_producao':
        request$ = this.apiService.getDiasBaixaProducao(this.inicio, this.fim, this.quantidade);
        break;
      case 'problemas_combinados':
        request$ = this.apiService.getDiasProblemasCombinados(
          this.inicio,
          this.fim,
          this.percentualFaltas,
          this.producaoMin
        );
        break;
      case 'funcionario':
        if (!this.nomeFuncionario) {
          this.error = 'Informe o nome do funcionário.';
          this.loading = false;
          return;
        }
        request$ = this.apiService.getRelatorioFuncionario(this.nomeFuncionario, this.inicio, this.fim);
        break;
      default:
        this.error = 'Tipo de relatório inválido.';
        this.loading = false;
        return;
    }

    request$.subscribe({
      next: (data: any) => {
        this.result = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao carregar relatório';
        this.loading = false;
      }
    });
  }

  isArray(value: any): boolean {
    return Array.isArray(value);
  }

  toPrettyJson(value: any): string {
    return JSON.stringify(value, null, 2);
  }

  exportarPDF(): void {
    alert('Exportação em desenvolvimento. Por enquanto, use copiar/colar do resultado.');
  }

  exportarCSV(): void {
    alert('Exportação em desenvolvimento. Por enquanto, use copiar/colar do resultado.');
  }
}
