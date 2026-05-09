import { Building2, Warehouse, Users, List } from "lucide-react";

const secciones = [
  { title: "Empresa", desc: "Datos de la organizacion, CUIT y moneda", icon: Building2 },
  { title: "Depositos", desc: "Gestion de depositos y ubicaciones", icon: Warehouse },
  { title: "Usuarios y roles", desc: "Permisos y accesos del equipo", icon: Users },
  { title: "Parametros", desc: "Configuracion general del sistema", icon: List },
];

export default function ConfiguracionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Configuracion</h1>
        <p className="text-sm text-zinc-500 mt-1">Parametros y configuracion del sistema</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {secciones.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-700 transition-colors cursor-pointer">
              <div className="rounded-lg p-3 w-fit bg-zinc-800 mb-4">
                <Icon className="h-5 w-5 text-zinc-400" />
              </div>
              <h2 className="text-base font-medium text-white mb-1">{s.title}</h2>
              <p className="text-sm text-zinc-500">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
