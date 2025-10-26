'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            📊 Dashboard de Módulos
          </h1>
          <p className="text-xl text-gray-600">
            Sistema de gestión de módulos de desarrollo y pagos
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Guest Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">👁️</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Vista de Invitado</h2>
              <p className="text-gray-600">
                Consulta los módulos y pagos en modo solo lectura
              </p>
            </div>
            
            <ul className="space-y-2 mb-6 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Ver módulos de desarrollo
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Consultar historial de pagos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">✗</span>
                Sin permisos de edición
              </li>
            </ul>

            <button
              onClick={() => router.push('/guest')}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
            >
              Entrar como Invitado
            </button>
          </div>

          {/* Admin Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow duration-300 border-2 border-indigo-200">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">🔐</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Panel de Administrador</h2>
              <p className="text-gray-600">
                Acceso completo para gestionar módulos y pagos
              </p>
            </div>
            
            <ul className="space-y-2 mb-6 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Crear y editar módulos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Gestionar pagos
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Configurar salario base
              </li>
            </ul>

            <button
              onClick={() => router.push('/login')}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
            >
              Iniciar Sesión como Admin
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>Sistema de gestión desarrollado con Next.js y Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
