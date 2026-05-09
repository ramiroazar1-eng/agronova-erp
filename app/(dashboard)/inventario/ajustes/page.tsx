import { Plus } from "lucide-react";

export default function AjustesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Ajustes de inventario</h1>
          <p className="text-sm text-zinc-500 mt-1">Correciones manuales de stock con trazabilidad</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          <Plus className="h-4 w-4" />
          Nuevo ajuste
        </button>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Fecha</th>
              <th className="px-6 py-4 font-medium">Producto</th>
              <th className="px-6 py-4 font-medium">Lote</th>
              <th className="px-6 py-4 font-medium text-right">Qty sistema</th>
              <th className="px-6 py-4 font-medium text-right">Qty real</th>
              <th className="px-6 py-4 font-medium text-right">Diferencia</th>
              <th className="px-6 py-4 font-medium">Motivo</th>
              <th className="px-6 py-4 font-medium">Usuario</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className="px-6 py-12 text-center text-zinc-500">Sin ajustes registrados.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
