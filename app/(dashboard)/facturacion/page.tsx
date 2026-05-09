import { Plus, Search } from "lucide-react";

export default function FacturacionPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Facturacion</h1>
          <p className="text-sm text-zinc-500 mt-1">Comprobantes emitidos y estado de cobro</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          <Plus className="h-4 w-4" />
          Nueva factura
        </button>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {["Emitidas", "Cobradas", "Pendientes", "Vencidas"].map((label) => (
          <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-xs text-zinc-500 mb-2">{label}</p>
            <p className="text-2xl font-semibold text-white">0</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input type="text" placeholder="Buscar factura..." className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500" />
        </div>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Numero</th>
              <th className="px-6 py-4 font-medium">Tipo</th>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Emision</th>
              <th className="px-6 py-4 font-medium">Vencimiento</th>
              <th className="px-6 py-4 font-medium text-right">Total</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className="px-6 py-12 text-center text-zinc-500">Sin facturas emitidas.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
