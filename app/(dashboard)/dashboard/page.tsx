import { DollarSign, ShoppingCart, Package, AlertTriangle, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";

const kpis = [
  { label: "Ventas del mes", value: "$0", change: "0%", up: true, icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { label: "Pedidos pendientes", value: "0", change: "despacho", up: true, icon: ShoppingCart, color: "text-blue-400", bg: "bg-blue-400/10" },
  { label: "Stock valorizado", value: "$0", change: "en deposito", up: true, icon: Package, color: "text-violet-400", bg: "bg-violet-400/10" },
  { label: "CxC vencida", value: "$0", change: "por cobrar", up: false, icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-400/10" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="text-sm text-zinc-500 mt-1">Resumen operativo de AgroNova</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-zinc-400">{kpi.label}</span>
                <div className={`rounded-lg p-2 ${kpi.bg}`}>
                  <Icon className={`h-4 w-4 ${kpi.color}`} />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-semibold text-white">{kpi.value}</span>
                <span className="flex items-center gap-1 text-xs text-zinc-500">
                  {kpi.up ? <ArrowUpRight className="h-3 w-3 text-emerald-400" /> : <ArrowDownRight className="h-3 w-3 text-amber-400" />}
                  {kpi.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
            <h2 className="text-sm font-medium text-white">Ultimos pedidos</h2>
            <a href="/ventas" className="text-xs text-emerald-400 hover:underline">Ver todos</a>
          </div>
          <div className="px-6 py-12 text-center text-zinc-500 text-sm">
            Sin pedidos aun. <a href="/ventas/nuevo" className="text-emerald-400 hover:underline">Crear el primero</a>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
            <h2 className="text-sm font-medium text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-zinc-500" />
              Proximos vencimientos
            </h2>
            <a href="/finanzas/cuentas-por-cobrar" className="text-xs text-emerald-400 hover:underline">Ver todos</a>
          </div>
          <div className="px-6 py-12 text-center text-zinc-500 text-sm">
            Sin vencimientos proximos.
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-amber-400">Sistema iniciado correctamente</p>
            <p className="text-xs text-zinc-500 mt-0.5">Base de datos conectada. Comenzá cargando productos, proveedores y el primer embarque.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
