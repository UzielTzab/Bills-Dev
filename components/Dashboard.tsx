'use client';

import React, { useEffect, useState } from 'react';
import ModuleForm from './ModuleForm';
import ModuleList from './ModuleList';
import ModuleTileList from './ModuleTileList';
import PaymentSidebar from './PaymentSidebar';
import Modal from './Modal';
import { ModuleItem, Payment } from '../lib/models';
import { loadModules, saveModules, loadBaseSalary, saveBaseSalary, loadPayments, savePayments } from '../lib/storage';
import { v4 as uuidv4 } from 'uuid';

type ViewMode = 'list' | 'cards';

export default function Dashboard() {
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [baseSalary, setBaseSalary] = useState<number>(20);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<ModuleItem | null>(null);
  const [isEditingBaseSalary, setIsEditingBaseSalary] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  useEffect(() => {
    // cargar desde localStorage
    const loaded = loadModules();
    const loadedPayments = loadPayments();
    setModules(loaded);
    setPayments(loadedPayments);
    setBaseSalary(loadBaseSalary());
  }, []);

  useEffect(() => {
    saveModules(modules);
  }, [modules]);

  useEffect(() => {
    savePayments(payments);
  }, [payments]);

  function handleSubmit(partial: Omit<ModuleItem, 'id' | 'createdAt'> & { id?: string }) {
    const now = new Date().toISOString();
    
    if (partial.id) {
      // Actualizar módulo existente
      setModules(prev => prev.map(m => 
        m.id === partial.id 
          ? { ...partial, id: partial.id, createdAt: m.createdAt } as ModuleItem
          : m
      ));
    } else {
      // Agregar nuevo módulo
      const item: ModuleItem = {
        id: uuidv4(),
        description: partial.description,
        hours: partial.hours,
        baseSalaryAtCreation: partial.baseSalaryAtCreation,
        price: partial.price,
        status: partial.status,
        createdAt: now,
      };
      setModules(prev => [item, ...prev]);
    }
    
    setIsModalOpen(false);
    setEditingModule(null);
  }

  function handleEdit(item: ModuleItem) {
    setEditingModule(item);
    setIsModalOpen(true);
  }

  function handleDelete(id: string) {
    setModules(prev => prev.filter(p => p.id !== id));
  }

  function handleBaseSalaryChange(v: number) {
    setBaseSalary(v);
    saveBaseSalary(v);
    setIsEditingBaseSalary(false);
  }

  function handleOpenModal() {
    setEditingModule(null);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingModule(null);
  }

  function handleAddPayment(payment: Omit<Payment, 'id' | 'createdAt'>) {
    const newPayment: Payment = {
      id: uuidv4(),
      amount: payment.amount,
      date: payment.date,
      createdAt: new Date().toISOString(),
    };
    setPayments(prev => [newPayment, ...prev]);
  }

  function handleDeletePayment(id: string) {
    setPayments(prev => prev.filter(p => p.id !== id));
  }

  // Calcular estadísticas
  const totalModules = modules.length;
  const totalAmount = modules.reduce((s, m) => s + (m.price || 0), 0);
  const totalPaid = payments.reduce((s, p) => s + p.amount, 0);
  const totalRemaining = totalAmount - totalPaid;

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar de pagos */}
      <PaymentSidebar
        payments={payments}
        onAddPayment={handleAddPayment}
        onDeletePayment={handleDeletePayment}
        totalToCover={totalAmount}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                  Dashboard de Módulos
                </h1>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Gestiona tus proyectos y cobros como dev fullstack
                </p>
              </div>
              <button
                onClick={handleOpenModal}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Nuevo módulo
              </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Salario Base Card */}
        <div className="mb-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-blue-100">Salario base por hora</h3>
              {isEditingBaseSalary ? (
                <div className="flex items-center gap-3 mt-2">
                  <input
                    type="number"
                    value={baseSalary}
                    onChange={e => setBaseSalary(Number(e.target.value))}
                    className="w-32 px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-white/50"
                    autoFocus
                  />
                  <button
                    onClick={() => handleBaseSalaryChange(baseSalary)}
                    className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => {
                      setBaseSalary(loadBaseSalary());
                      setIsEditingBaseSalary(false);
                    }}
                    className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <div className="flex items-baseline gap-3 mt-2">
                  <p className="text-4xl font-bold">${baseSalary}</p>
                  <button
                    onClick={() => setIsEditingBaseSalary(true)}
                    className="text-sm text-blue-100 hover:text-white underline"
                  >
                    Editar
                  </button>
                </div>
              )}
              <p className="text-xs text-blue-100 mt-2">
                Los nuevos módulos usarán este valor para calcular el precio
              </p>
            </div>
            <svg className="w-16 h-16 text-white/20" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total módulos</p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-2">{totalModules}</p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total a cobrar</p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-2">${totalAmount.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total pagado</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">${totalPaid.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total restante</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">${totalRemaining.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
                <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {totalModules > 0 && totalAmount > 0 && (
          <div className="mb-8 bg-white dark:bg-zinc-900 rounded-lg shadow p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Progreso de pagos
              </span>
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {((totalPaid / totalAmount) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((totalPaid / totalAmount) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Module List */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow border border-zinc-200 dark:border-zinc-800 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Mis módulos ({totalModules})
            </h2>
            
            {/* Toggle de vista */}
            <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
                title="Vista de lista"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                Lista
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
                title="Vista de tarjetas"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Cards
              </button>
            </div>
          </div>
          
          {viewMode === 'list' ? (
            <ModuleTileList items={modules} onEdit={handleEdit} onDelete={handleDelete} />
          ) : (
            <ModuleList items={modules} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </div>
      </main>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingModule ? 'Editar módulo' : 'Nuevo módulo'}
      >
        <ModuleForm
          baseSalary={baseSalary}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          editingModule={editingModule}
        />
      </Modal>
      </div>
    </div>
  );
}