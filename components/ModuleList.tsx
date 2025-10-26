'use client';

import React from 'react';
import { ModuleItem } from '../lib/models';

interface Props {
  items: ModuleItem[];
  onEdit: (item: ModuleItem) => void;
  onDelete: (id: string) => void;
}

export default function ModuleList({ items, onEdit, onDelete }: Props) {
  function getStatusBadge(status: string) {
    const colors = {
      'En desarrollo': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      'Finalizado': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      'Probado': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    };
    return colors[status as keyof typeof colors] || colors['En desarrollo'];
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-12 w-12 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">No hay módulos</h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Comienza agregando un nuevo módulo.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map(item => (
        <div
          key={item.id}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-5 hover:shadow-lg transition-shadow"
        >
          {/* Header con badge de estado */}
          <div className="flex items-start justify-between mb-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(item.status)}`}>
              {item.status}
            </span>
          </div>

          {/* Descripción */}
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2 line-clamp-2">
            {item.description}
          </h3>

          {/* Información del módulo */}
          <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            <div className="flex justify-between">
              <span>Horas:</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.hours}h</span>
            </div>
            <div className="flex justify-between">
              <span>Precio:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">${item.price.toFixed(2)}</span>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800">
            <button
              onClick={() => onEdit(item)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors"
            >
              Editar
            </button>
            <button
              onClick={() => {
                if (confirm('¿Estás seguro de eliminar este módulo?')) {
                  onDelete(item.id);
                }
              }}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          {/* Metadata */}
          <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-400">
            Creado: {new Date(item.createdAt).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}