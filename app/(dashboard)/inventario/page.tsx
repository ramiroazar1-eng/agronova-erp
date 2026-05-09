import { Search, Filter, AlertTriangle } from "lucide-react";

export default function InventarioPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Stock</h1>
          <p className="text-sm text-zinc-500 mt-1">Inventario en tiempo real por producto y lote</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors">Por producto</button>
          <button className="rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">Por lote</button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Stock total (unidades)</p>
          <p className="text-2xl font-semibold text-white">0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Stock valorizado</p>
          <p className="text-2xl font-semibold text-white">$0</p>
        </div>
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
          <p className="text-xs text-amber-400 mb-2 flex items-center gap-1"><AlertTriangle className="h-3 w-3" />Productos bajo minimo</p>
          <p className="text-2xl font-semibold text-amber-400">0</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input type="text" placeholder="Buscar por producto o lote..." className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors">
          <Filter className="h-4 w-4" />Filtros
        </button>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Producto</th>
              <th className="px-6 py-4 font-medium">SKU</th>
              <th className="px-6 py-4 font-medium">Lote</th>
              <th className="px-6 py-4 font-medium">Deposito</th>
              <th className="px-6 py-4 font-medium text-right">Fisico</th>
              <th className="px-6 py-4 font-medium text-right">Reservado</th>
              <th className="px-6 py-4 font-medium text-right">Disponible</th>
              <th className="px-6 py-4 font-medium text-right">Costo unit.</th>
              <th className="px-6 py-4 font-medium text-right">Valor total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} className="px-6 py-12 text-center text-zinc-500">
                Sin stock registrado. Ingresa mercaderia desde un embarque para ver el stock aqui.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
