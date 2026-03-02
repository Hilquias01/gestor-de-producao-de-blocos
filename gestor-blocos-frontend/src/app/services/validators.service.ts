import { Injectable } from '@angular/core';

/**
 * Serviço centralizado para validações de dados
 */
@Injectable({
  providedIn: 'root'
})
export class ValidatorsService {

  /**
   * Valida nome (não vazio, min 3 caracteres)
   */
  validateNome(nome: string): { valid: boolean; message?: string } {
    if (!nome || nome.trim().length === 0) {
      return { valid: false, message: 'Nome é obrigatório' };
    }
    if (nome.trim().length < 3) {
      return { valid: false, message: 'Nome deve ter no mínimo 3 caracteres' };
    }
    return { valid: true };
  }

  /**
   * Valida data (não pode ser vazia ou futura)
   */
  validateData(data: string, allowFuture: boolean = false): { valid: boolean; message?: string } {
    if (!data) {
      return { valid: false, message: 'Data é obrigatória' };
    }
    const dataObj = new Date(data);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (dataObj > hoje && !allowFuture) {
      return { valid: false, message: 'Data não pode ser no futuro' };
    }
    return { valid: true };
  }

  /**
   * Valida número (não vazio, positivo)
   */
  validateNumero(valor: number, minimo: number = 0): { valid: boolean; message?: string } {
    if (valor === null || valor === undefined) {
      return { valid: false, message: 'Valor é obrigatório' };
    }
    if (valor < minimo) {
      return { valid: false, message: `Valor deve ser maior ou igual a ${minimo}` };
    }
    return { valid: true };
  }

  /**
   * Valida temperatura (-50 a 60)
   */
  validateTemperatura(temperatura: number): { valid: boolean; message?: string } {
    if (temperatura === null || temperatura === undefined) {
      return { valid: true }; // Opcional
    }
    if (temperatura < -50 || temperatura > 60) {
      return { valid: false, message: 'Temperatura deve estar entre -50°C e 60°C' };
    }
    return { valid: true };
  }

  /**
   * Valida campo obrigatório
   */
  validateRequired(valor: any, fieldName: string): { valid: boolean; message?: string } {
    if (!valor || (typeof valor === 'string' && valor.trim().length === 0)) {
      return { valid: false, message: `${fieldName} é obrigatório` };
    }
    return { valid: true };
  }

  /**
   * Valida um objeto completo com regras customizadas
   */
  validateObject(obj: any, rules: { [key: string]: (val: any) => { valid: boolean; message?: string } }): 
    { valid: boolean; errors: { [key: string]: string } } {
    const errors: { [key: string]: string } = {};

    for (const field in rules) {
      if (rules.hasOwnProperty(field)) {
        const result = rules[field](obj[field]);
        if (!result.valid) {
          errors[field] = result.message || 'Inválido';
        }
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }
}
