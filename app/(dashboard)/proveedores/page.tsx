import { Plus, Search } from "lucide-react";
import Link from "next/link";

export default function ProveedoresPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Proveedores</h1>
          <p className="text-sm text-zinc-500 mt-1">Gestion de proveedores y evaluaciones</p>
        </div>
        <Link href="/proveedores/nuevo" className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          <Plus className="h-4 w-4" />
          Nuevo proveedor
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input type="text" placeholder="Buscar proveedor..." className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
        </div>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Nombre</th>
              <th className="px-6 py-4 font-medium">Pais</th>
              <th className="px-6 py-4 font-medium">Contacto</th>
              <th className="px-6 py-4 font-medium">Moneda</th>
              <th className="px-6 py-4 font-medium">Lead time</th>
              <th className="px-6 py-4 font-medium">Score calidad</th>
              <th className="px-6 py-4 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={7} className="px-6 py-12 text-center text-zinc-500">
                No hay proveedores. <Link href="/proveedores/nuevo" className="text-emerald-400 hover:underline">Crear el primero</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
