import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

/**
 * Serviço genérico para operações CRUD padrão.
 * Elimina duplicação de código entre diferentes serviços.
 */
@Injectable({
  providedIn: 'root'
})
export class BaseService<T> {
  constructor(protected http: HttpClient, protected apiUrl: string) {}

  /**
   * Lista todos os registros
   */
  getAll(): Observable<T[]> {
    return this.http.get<T[]>(this.apiUrl).pipe(
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Obtém um registro por ID
   */
  getById(id: number): Observable<T> {
    return this.http.get<T>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Cria um novo registro
   */
  create(data: T): Observable<T> {
    return this.http.post<T>(this.apiUrl, data).pipe(
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Atualiza um registro existente
   */
  update(id: number, data: T): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}/${id}`, data).pipe(
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Deleta um registro
   */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Trata erros HTTP de forma centralizada
   */
  protected handleError(error: any) {
    let errorMessage = 'Erro ao processar requisição';

    if (error.error instanceof ErrorEvent) {
      // Erro do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do servidor
      errorMessage = error.error?.message || `Erro ${error.status}: ${error.statusText}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
