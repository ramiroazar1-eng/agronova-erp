import { Plus, Search, Ship } from "lucide-react";
import Link from "next/link";

export default function ImportacionesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Embarques</h1>
          <p className="text-sm text-zinc-500 mt-1">Registro de importaciones y calculo de costo landed</p>
        </div>
        <Link href="/importaciones/nuevo" className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          <Plus className="h-4 w-4" />
          Nuevo embarque
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2 flex items-center gap-1"><Ship className="h-3 w-3" />En transito</p>
          <p className="text-2xl font-semibold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Costo pendiente confirmar</p>
          <p className="text-2xl font-semibold text-white">$0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Diferencia est. vs real</p>
          <p className="text-2xl font-semibold text-white">$0</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input type="text" placeholder="Buscar embarque..." className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
        </div>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Numero</th>
              <th className="px-6 py-4 font-medium">Proveedor</th>
              <th className="px-6 py-4 font-medium">Fecha pedido</th>
              <th className="px-6 py-4 font-medium">ETA estimado</th>
              <th className="px-6 py-4 font-medium">ETA real</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium text-right">FOB total</th>
              <th className="px-6 py-4 font-medium text-right">Costo landed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className="px-6 py-12 text-center text-zinc-500">
                No hay embarques. <Link href="/importaciones/nuevo" className="text-emerald-400 hover:underline">Registrar el primero</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
