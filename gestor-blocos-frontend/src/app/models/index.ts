// Interfaces centralizadas para toda a aplicação
export interface BaseEntity {
  id?: number;
}

export interface Funcionario extends BaseEntity {
  nome: string;
  cargo: string;
  ativo: boolean;
}

export interface Attendance extends BaseEntity {
  employeeName: string;
  date: string;
  status: string;
  checkIn?: string;
  checkOut?: string;
  justification?: string;
}

export interface Producao extends BaseEntity {
  data: string;
  quantidade: number;
  turno: string;
  observacoes?: string;
}

export interface Material extends BaseEntity {
  tipo: string;
  unidade: string;
  quantidade?: number;
  minimo?: number;
}

export interface Manutencao extends BaseEntity {
  maquina: string;
  descricao: string;
  data: string;
  valor: number;
  status: string;
}

export interface Clima extends BaseEntity {
  data: string;
  condicaoManha: string;
  condicaoTarde: string;
  temperatura?: number;
  observacoes?: string;
}

export interface ApiResponse<T> {
  status: number;
  error?: string;
  message?: string;
  data?: T;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
}
