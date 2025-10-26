# Dashboard de módulos

Arquitectura (simple y separada):

- `lib/models.ts` - tipos TypeScript para los módulos.
- `lib/storage.ts` - funciones de persistencia usando `localStorage` (load/save para módulos y `baseSalary`).
- `components/ModuleForm.tsx` - formulario para crear un módulo (usa `baseSalary` para calcular precio estimado).
- `components/ModuleList.tsx` - lista de módulos con acciones: cambiar estado, marcar como pagado, editar monto pagado y eliminar.
- `components/Dashboard.tsx` - orquesta todo: carga/guarda, resumen y control del `baseSalary`.
- `app/dashboard/page.tsx` - página Next.js que muestra el dashboard.

Concepto:
- Cada módulo guarda `baseSalaryAtCreation` para mantener el precio histórico aunque cambie el salario base global.
- Estados de progreso: "En desarrollo", "Finalizado", "Probado".
- Estado de pago: `paid` boolean; además `paidAmount`, `remainingAmount` y `paidDate`.

Cómo usar:
1. Ejecuta la app Next.js (`npm run dev` o `pnpm dev`).
2. Abre `/dashboard`.
3. Establece el `Salario base` y agrega módulos con horas y descripción.
4. Marca pagos y actualiza montos; todo se guarda en `localStorage`.

Siguientes mejoras recomendadas:
- Sustituir `localStorage` por una API/DB para persistencia real.
- Añadir validaciones y tests unitarios.
- Mejorar la UI con un framework (Tailwind, Chakra, etc.).
