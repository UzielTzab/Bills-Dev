'use client';

import { useEffect, useState } from 'react';
import { ModuleItem, Payment } from '@/lib/models';
import { loadModules, loadPayments, loadBaseSalary } from '@/lib/storage';
import { useRouter } from 'next/navigation';

export default function GuestPage() {
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [baseSalary, setBaseSalary] = useState(0);
  const router = useRouter();

  useEffect(() => {
    setModules(loadModules());
    setPayments(loadPayments());
    setBaseSalary(loadBaseSalary());
  }, []);

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalModules = modules.reduce((sum, m) => sum + m.price, 0);
  const remaining = totalModules - totalPaid;

  const getStatusBadge = (status: string) => {
    const colors: { [key: string]: string } = {
      'En desarrollo': 'bg-yellow-100 text-yellow-800',
      'Finalizado': 'bg-green-100 text-green-800',
      'Probado': 'bg-blue-100 text-blue-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Vista de Invitado</h1>
              <p className="text-sm text-gray-500">Solo lectura - Módulos y Pagos</p>
            </div>
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              ← Volver al inicio
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Payment Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">💰 Pagos</h2>
              
              {/* Summary Cards */}
              <div className="space-y-3 mb-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-600 font-medium">Total Pagado</p>
                  <p className="text-2xl font-bold text-green-700">${totalPaid.toFixed(2)}</p>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-600 font-medium">Total Módulos</p>
                  <p className="text-2xl font-bold text-blue-700">${totalModules.toFixed(2)}</p>
                </div>
                
                <div className={`border rounded-lg p-4 ${remaining > 0 ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
                  <p className={`text-sm font-medium ${remaining > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                    Por Cobrar
                  </p>
                  <p className={`text-2xl font-bold ${remaining > 0 ? 'text-red-700' : 'text-gray-700'}`}>
                    ${remaining.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Payment History */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Historial de Pagos</h3>
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {payments.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No hay pagos registrados</p>
                  ) : (
                    payments
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((payment) => (
                        <div key={payment.id} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-gray-800">${payment.amount.toFixed(2)}</p>
                              <p className="text-xs text-gray-500">
                                {new Date(payment.date + 'T00:00:00').toLocaleDateString('es-MX', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Modules */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">📋 Módulos de Desarrollo</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-700">
                    <span className="font-semibold">Salario Base:</span> ${baseSalary.toFixed(2)}/hora
                  </p>
                </div>
              </div>

              {/* Module Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-sm text-purple-600 font-medium">Total Módulos</p>
                  <p className="text-2xl font-bold text-purple-700">{modules.length}</p>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="text-sm text-orange-600 font-medium">Horas Totales</p>
                  <p className="text-2xl font-bold text-orange-700">
                    {modules.reduce((sum, m) => sum + m.hours, 0)}h
                  </p>
                </div>
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                  <p className="text-sm text-indigo-600 font-medium">Valor Total</p>
                  <p className="text-2xl font-bold text-indigo-700">${totalModules.toFixed(2)}</p>
                </div>
              </div>

              {/* Modules List */}
              <div className="space-y-4">
                {modules.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No hay módulos registrados</p>
                ) : (
                  modules.map((module) => (
                    <div key={module.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800 flex-1">{module.description}</h3>
                        {getStatusBadge(module.status)}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Horas</p>
                          <p className="font-semibold text-gray-700">{module.hours}h</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Precio</p>
                          <p className="font-semibold text-gray-700">${module.price.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Salario Base</p>
                          <p className="font-semibold text-gray-700">${module.baseSalaryAtCreation.toFixed(2)}/h</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
