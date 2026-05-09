export default function CuentasPorCobrarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Cuentas por Cobrar</h1>
        <p className="text-sm text-zinc-500 mt-1">Facturas pendientes y aging de cobranzas</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {["Al dia", "1-30 dias", "31-60 dias", "+60 dias"].map((label) => (
          <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-xs text-zinc-500 mb-2">{label}</p>
            <p className="text-2xl font-semibold text-white">$0</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Factura</th>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Emision</th>
              <th className="px-6 py-4 font-medium">Vencimiento</th>
              <th className="px-6 py-4 font-medium text-right">Total</th>
              <th className="px-6 py-4 font-medium text-right">Saldo</th>
              <th className="px-6 py-4 font-medium">Dias venc.</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} className="px-6 py-12 text-center text-zinc-500">Sin cuentas por cobrar.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
