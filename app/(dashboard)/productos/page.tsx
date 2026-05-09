import { Plus, Search, Filter } from "lucide-react";
import Link from "next/link";

export default function ProductosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Productos</h1>
          <p className="text-sm text-zinc-500 mt-1">Gestioná tu catalogo de productos</p>
        </div>
        <Link href="/productos/nuevo" className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          <Plus className="h-4 w-4" />
          Nuevo producto
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input type="text" placeholder="Buscar por nombre o SKU..." className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors">
          <Filter className="h-4 w-4" />Filtros
        </button>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">SKU</th>
              <th className="px-6 py-4 font-medium">Nombre</th>
              <th className="px-6 py-4 font-medium">Categoria</th>
              <th className="px-6 py-4 font-medium text-right">Stock</th>
              <th className="px-6 py-4 font-medium text-right">Costo landed</th>
              <th className="px-6 py-4 font-medium text-right">Precio</th>
              <th className="px-6 py-4 font-medium text-right">Margen</th>
              <th className="px-6 py-4 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className="px-6 py-12 text-center text-zinc-500">
                No hay productos cargados. <Link href="/productos/nuevo" className="text-emerald-400 hover:underline">Crear el primero</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
