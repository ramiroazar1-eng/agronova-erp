export default function LotesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Lotes</h1>
        <p className="text-sm text-zinc-500 mt-1">Gestion de lotes por embarque y producto</p>
      </div>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="px-6 py-4 font-medium">Numero de lote</th>
              <th className="px-6 py-4 font-medium">Producto</th>
              <th className="px-6 py-4 font-medium">Embarque</th>
              <th className="px-6 py-4 font-medium">Deposito</th>
              <th className="px-6 py-4 font-medium">Fecha ingreso</th>
              <th className="px-6 py-4 font-medium text-right">Qty original</th>
              <th className="px-6 py-4 font-medium text-right">Qty actual</th>
              <th className="px-6 py-4 font-medium text-right">Costo landed</th>
              <th className="px-6 py-4 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} className="px-6 py-12 text-center text-zinc-500">Sin lotes registrados. Se crean automaticamente al ingresar un embarque.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
