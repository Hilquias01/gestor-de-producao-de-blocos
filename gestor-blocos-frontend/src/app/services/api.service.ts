import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export const CONFIG = {
  API_URL: 'http://localhost:8080/api',
  TIMEOUT: 30000,
  APP_VERSION: '1.0.0',
  DEBUG: true,
  STATUS_ATTENDANCE: ['presente', 'falta', 'atestado', 'férias'],
  STATUS_MANUTENCAO: ['concluída', 'pendente', 'em andamento'],
  TURNOS: ['manhã', 'tarde', 'noite'],
  CONDICOES_CLIMA: ['ensolarado', 'nublado', 'chuvoso', 'parcialmente nublado', 'neblina'],
  TIPOS_MATERIAL: ['cimento', 'areia', 'pedrisco', 'água', 'aditivo'],
  COLORS: {
    presente: '#10b981',
    falta: '#ef4444',
    atestado: '#f59e0b',
    férias: '#3b82f6',
    'concluída': '#10b981',
    'pendente': '#f59e0b',
    'em andamento': '#3b82f6'
  }
};

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = CONFIG.API_URL;

  constructor(private http: HttpClient) {}

  // ================================
  // PRESENÇA (ATTENDANCE)
  // ================================

  getAttendances(filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/attendances`);
  }

  getAttendanceById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/attendances/${id}`);
  }

  createAttendance(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/attendances`, data);
  }

  updateAttendance(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/attendances/${id}`, data);
  }

  deleteAttendance(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/attendances/${id}`);
  }

  // ================================
  // PRODUÇÃO
  // ================================

  getProducoes(filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/producoes`);
  }

  getProducaoById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/producoes/${id}`);
  }

  createProducao(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/producoes`, data);
  }

  updateProducao(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/producoes/${id}`, data);
  }

  deleteProducao(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/producoes/${id}`);
  }

  // ================================
  // FUNCIONÁRIO
  // ================================

  getFuncionarios(filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/funcionarios`);
  }

  getFuncionarioById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/funcionarios/${id}`);
  }

  createFuncionario(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/funcionarios`, data);
  }

  updateFuncionario(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/funcionarios/${id}`, data);
  }

  deleteFuncionario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/funcionarios/${id}`);
  }

  // ================================
  // MATERIAL
  // ================================

  getMateriais(filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/materiais`);
  }

  getMaterialById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/materiais/${id}`);
  }

  createMaterial(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/materiais`, data);
  }

  updateMaterial(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/materiais/${id}`, data);
  }

  deleteMaterial(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/materiais/${id}`);
  }

  // ================================
  // MANUTENÇÃO
  // ================================

  getManutencoes(filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/manutencoes`);
  }

  getManutencaoById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/manutencoes/${id}`);
  }

  createManutencao(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/manutencoes`, data);
  }

  updateManutencao(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/manutencoes/${id}`, data);
  }

  deleteManutencao(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/manutencoes/${id}`);
  }

  // ================================
  // CLIMA
  // ================================

  getClimas(filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/climas`);
  }

  getClimaById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/climas/${id}`);
  }

  createClima(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/climas`, data);
  }

  updateClima(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/climas/${id}`, data);
  }

  deleteClima(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/climas/${id}`);
  }

  // ================================
  // RELATÓRIOS
  // ================================

  getResumoPresenca(inicio: string, fim: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/relatorios/presenca`, {
      params: { inicio, fim }
    });
  }

  getProducaoTotal(inicio: string, fim: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/relatorios/producao/total`, {
      params: { inicio, fim }
    });
  }

  getProducaoPorTurno(inicio: string, fim: string, turno: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/relatorios/producao/turno`, {
      params: { inicio, fim, turno }
    });
  }

  getAnaliseProdutividade(inicio: string, fim: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/relatorios/analise/produtividade`, {
      params: { inicio, fim }
    });
  }

  getDiasBaixaPresenca(inicio: string, fim: string, percentual: number = 0.3): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/relatorios/analise/dias-baixa-presenca`, {
      params: { inicio, fim, percentual: String(percentual) }
    });
  }

  getDiasBaixaProducao(inicio: string, fim: string, quantidade: number = 50): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/relatorios/analise/dias-baixa-producao`, {
      params: { inicio, fim, quantidade: String(quantidade) }
    });
  }

  getDiasProblemasCombinados(
    inicio: string,
    fim: string,
    percentualFaltas: number = 0.3,
    producaoMin: number = 50
  ): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/relatorios/analise/problemas-combinados`, {
      params: {
        inicio,
        fim,
        percentualFaltas: String(percentualFaltas),
        producaoMin: String(producaoMin)
      }
    });
  }

  getRelatorioFuncionario(nome: string, inicio: string, fim: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/relatorios/funcionario`, {
      params: { nome, inicio, fim }
    });
  }
}
