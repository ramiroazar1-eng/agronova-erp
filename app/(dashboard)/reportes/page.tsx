import Link from "next/link";
import { BarChart2, Package, Users, TrendingUp } from "lucide-react";

const reportes = [
  { title: "Ventas", desc: "Facturacion por periodo, canal y cliente", icon: BarChart2, href: "/reportes/ventas", color: "text-blue-400", bg: "bg-blue-400/10" },
  { title: "Inventario", desc: "Stock valorizado y rotacion de productos", icon: Package, href: "/reportes/inventario", color: "text-violet-400", bg: "bg-violet-400/10" },
  { title: "Clientes", desc: "Ranking y segmentacion de clientes", icon: Users, href: "/reportes/clientes", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { title: "Importaciones", desc: "Costos y margenes por embarque", icon: TrendingUp, href: "/reportes/importaciones", color: "text-amber-400", bg: "bg-amber-400/10" },
];

export default function ReportesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Reportes</h1>
        <p className="text-sm text-zinc-500 mt-1">Analisis y exportacion de datos</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {reportes.map((r) => {
          const Icon = r.icon;
          return (
            <Link key={r.title} href={r.href} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-700 transition-colors">
              <div className={`rounded-lg p-3 w-fit ${r.bg} mb-4`}>
                <Icon className={`h-5 w-5 ${r.color}`} />
              </div>
              <h2 className="text-base font-medium text-white mb-1">{r.title}</h2>
              <p className="text-sm text-zinc-500">{r.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
