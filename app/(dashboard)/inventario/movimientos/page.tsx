export default function MovimientosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Movimientos de inventario</h1>
        <p className="text-sm text-zinc-500 mt-1">Historial completo de entradas, salidas y ajustes</p>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Fecha</th>
              <th className="px-6 py-4 font-medium">Tipo</th>
              <th className="px-6 py-4 font-medium">Producto</th>
              <th className="px-6 py-4 font-medium">Lote</th>
              <th className="px-6 py-4 font-medium">Deposito</th>
              <th className="px-6 py-4 font-medium text-right">Cantidad</th>
              <th className="px-6 py-4 font-medium text-right">Costo unit.</th>
              <th className="px-6 py-4 font-medium">Referencia</th>
              <th className="px-6 py-4 font-medium">Usuario</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} className="px-6 py-12 text-center text-zinc-500">Sin movimientos registrados aun.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
