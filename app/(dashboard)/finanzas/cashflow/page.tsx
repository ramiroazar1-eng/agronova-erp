export default function CashflowPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Cashflow</h1>
        <p className="text-sm text-zinc-500 mt-1">Flujo de fondos proyectado</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Ingresos proximos 30 dias</p>
          <p className="text-2xl font-semibold text-emerald-400">$0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Egresos proximos 30 dias</p>
          <p className="text-2xl font-semibold text-red-400">$0</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-xs text-zinc-500 mb-2">Saldo proyectado</p>
          <p className="text-2xl font-semibold text-white">$0</p>
        </div>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-sm text-zinc-500 text-center py-8">El cashflow se completa automaticamente con las CxC y CxP registradas.</p>
      </div>
    </div>
  );
}
