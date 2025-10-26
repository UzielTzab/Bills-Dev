'use client';

import React, { useState, useEffect } from 'react';
import { ModuleItem, ModuleStatus } from '../lib/models';

interface Props {
  baseSalary: number;
  onSubmit: (item: Omit<ModuleItem, 'id' | 'createdAt'> & { id?: string }) => void;
  onCancel?: () => void;
  editingModule?: ModuleItem | null;
}

export default function ModuleForm({ baseSalary, onSubmit, onCancel, editingModule }: Props) {
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState<string>('1');
  const [status, setStatus] = useState<ModuleStatus>('En desarrollo');

  useEffect(() => {
    if (editingModule) {
      setDescription(editingModule.description);
      setHours(String(editingModule.hours));
      setStatus(editingModule.status);
    } else {
      // Reset cuando no hay módulo en edición
      setDescription('');
      setHours('1');
      setStatus('En desarrollo');
    }
  }, [editingModule]);

  const price = Math.round(Number(hours) * (editingModule?.baseSalaryAtCreation ?? baseSalary) * 100) / 100;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description.trim()) return;
    
    const hoursNum = Number(hours);
    
    onSubmit({
      id: editingModule?.id,
      description: description.trim(),
      hours: hoursNum,
      baseSalaryAtCreation: editingModule?.baseSalaryAtCreation ?? baseSalary,
      price,
      status,
    });
    
    // Reset form
    if (!editingModule) {
      setDescription('');
      setHours('1');
      setStatus('En desarrollo');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
          Descripción del módulo
        </label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-zinc-800 dark:text-zinc-100 resize-none"
          rows={3}
          placeholder="Ej: Implementación de módulo de autenticación"
          required
        />
      </div>

      {/* Horas */}
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
          Horas de trabajo
        </label>
        <input
          type="number"
          min={0.25}
          step={0.25}
          value={hours}
          onChange={e => setHours(e.target.value)}
          className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-zinc-800 dark:text-zinc-100"
          required
        />
      </div>

      {/* Estado */}
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
          Estado del desarrollo
        </label>
        <select
          value={status}
          onChange={e => setStatus(e.target.value as ModuleStatus)}
          className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-zinc-800 dark:text-zinc-100"
        >
          <option value="En desarrollo">En desarrollo</option>
          <option value="Finalizado">Finalizado</option>
          <option value="Probado">Probado</option>
        </select>
      </div>

      {/* Precio estimado */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Precio total:</span>
          <span className="text-lg font-bold text-blue-600 dark:text-blue-400">${price.toFixed(2)}</span>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
          {Number(hours)} hora{Number(hours) !== 1 ? 's' : ''} × ${editingModule?.baseSalaryAtCreation ?? baseSalary}/hora
        </p>
      </div>

      {/* Botones */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {editingModule ? 'Guardar cambios' : 'Agregar módulo'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 border border-zinc-300 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium transition-colors"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}