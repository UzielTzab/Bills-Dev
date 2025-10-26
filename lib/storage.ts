const MODULES_KEY = 'dashboard_modules_v1';
const BASE_SALARY_KEY = 'dashboard_base_salary_v1';
const PAYMENTS_KEY = 'dashboard_payments_v1';

import { ModuleItem, Payment } from './models';

export function loadModules(): ModuleItem[] {
  try {
    const raw = localStorage.getItem(MODULES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ModuleItem[];
  } catch (e) {
    console.error('Error loading modules from storage', e);
    return [];
  }
}

export function saveModules(items: ModuleItem[]) {
  try {
    localStorage.setItem(MODULES_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Error saving modules', e);
  }
}

export function loadBaseSalary(): number {
  try {
    const raw = localStorage.getItem(BASE_SALARY_KEY);
    if (!raw) return 20; // asumimos 20 por defecto (puede cambiar)
    return Number(raw) || 20;
  } catch (e) {
    console.error('Error loading base salary', e);
    return 20;
  }
}

export function saveBaseSalary(value: number) {
  try {
    localStorage.setItem(BASE_SALARY_KEY, String(value));
  } catch (e) {
    console.error('Error saving base salary', e);
  }
}

export function loadPayments(): Payment[] {
  try {
    const raw = localStorage.getItem(PAYMENTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Payment[];
  } catch (e) {
    console.error('Error loading payments from storage', e);
    return [];
  }
}

export function savePayments(items: Payment[]) {
  try {
    localStorage.setItem(PAYMENTS_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Error saving payments', e);
  }
}