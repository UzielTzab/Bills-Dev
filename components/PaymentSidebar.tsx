'use client';

import React, { useState } from 'react';
import { Payment } from '../lib/models';

interface Props {
  payments: Payment[];
  onAddPayment: (payment: Omit<Payment, 'id' | 'createdAt'>) => void;
  onDeletePayment: (id: string) => void;
  totalToCover: number;
}

export default function PaymentSidebar({ payments, onAddPayment, onDeletePayment, totalToCover }: Props) {
  const [amount, setAmount] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isAdding, setIsAdding] = useState(false);

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const remaining = totalToCover - totalPaid;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    onAddPayment({
      amount: Number(amount),
      date: date,
    });

    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
    setIsAdding(false);
  }

  return (
    <div className="w-80 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 h-screen overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          Pagos Recibidos
        </h2>
        
        {/* Resumen */}
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
            <p className="text-xs font-medium text-green-100">Total pagado</p>
            <p className="text-2xl font-bold mt-1">${totalPaid.toFixed(2)}</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
            <p className="text-xs font-medium text-blue-100">Total a cobrar</p>
            <p className="text-2xl font-bold mt-1">${totalToCover.toFixed(2)}</p>
          </div>
          
          <div className={`rounded-lg p-4 text-white ${remaining >= 0 ? 'bg-gradient-to-br from-red-500 to-red-600' : 'bg-gradient-to-br from-purple-500 to-purple-600'}`}>
            <p className="text-xs font-medium opacity-90">{remaining >= 0 ? 'Resta por cobrar' : 'Pagado en exceso'}</p>
            <p className="text-2xl font-bold mt-1">${Math.abs(remaining).toFixed(2)}</p>
          </div>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Agregar pago
        </button>
      </div>

      {/* Formulario de agregar pago */}
      {isAdding && (
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Monto
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="200.00"
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-zinc-900 dark:text-zinc-100"
                required
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Fecha
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-zinc-900 dark:text-zinc-100"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-3 rounded-lg transition-colors"
              >
                Guardar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setAmount('');
                  setDate(new Date().toISOString().split('T')[0]);
                }}
                className="px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de pagos */}
      <div className="flex-1 p-6 space-y-3">
        <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">
          Historial ({payments.length})
        </h3>
        
        {payments.length === 0 ? (
          <div className="text-center py-8">
            <svg className="mx-auto h-12 w-12 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Sin pagos registrados</p>
          </div>
        ) : (
          <div className="space-y-2">
            {payments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(payment => (
              <div
                key={payment.id}
                className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-3 flex items-center justify-between hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors group"
              >
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-green-600 dark:text-green-400">
                      ${payment.amount.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {new Date(payment.date + 'T00:00:00').toLocaleDateString('es-MX', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm('¿Eliminar este pago?')) {
                      onDeletePayment(payment.id);
                    }
                  }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
