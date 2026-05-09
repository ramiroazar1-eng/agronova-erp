import { Plus } from "lucide-react";

export default function ListasPreciosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Listas de Precios</h1>
          <p className="text-sm text-zinc-500 mt-1">Gestion de listas y descuentos por volumen</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          <Plus className="h-4 w-4" />
          Nueva lista
        </button>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Nombre</th>
              <th className="px-6 py-4 font-medium">Moneda</th>
              <th className="px-6 py-4 font-medium">Productos</th>
              <th className="px-6 py-4 font-medium">Por defecto</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">Sin listas de precios.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
