export type ModuleStatus = 'En desarrollo' | 'Finalizado' | 'Probado';

export interface ModuleItem {
  id: string;
  description: string;
  hours: number;
  baseSalaryAtCreation: number;
  price: number;
  status: ModuleStatus;
  createdAt: string;
}

export interface Payment {
  id: string;
  amount: number;
  date: string;
  createdAt: string;
}

export interface StorageData {
  modules: ModuleItem[];
  payments: Payment[];
  baseSalary: number;
}