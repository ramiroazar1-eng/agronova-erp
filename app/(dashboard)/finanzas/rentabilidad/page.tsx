export default function RentabilidadPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Rentabilidad</h1>
        <p className="text-sm text-zinc-500 mt-1">Margen bruto por producto y canal</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Ingresos del mes</p>
          <p className="text-2xl font-semibold text-white">$0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Costo de ventas</p>
          <p className="text-2xl font-semibold text-white">$0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Margen bruto</p>
          <p className="text-2xl font-semibold text-emerald-400">0%</p>
        </div>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-sm text-zinc-500 text-center py-8">Los reportes de rentabilidad se generan automaticamente con las ventas facturadas.</p>
      </div>
    </div>
  );
}
