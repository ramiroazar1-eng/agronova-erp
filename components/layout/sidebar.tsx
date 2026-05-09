"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  Users,
  Truck,
  Ship,
  DollarSign,
  FileText,
  BarChart2,
  Settings,
  ChevronDown,
  BriefcaseBusiness,
  PanelsTopLeft,
  Scissors,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import type { AuthUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

type NavChild = {
  name: string;
  href: string;
};

type NavItem = {
  name: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: NavChild[];
};

const navigation: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    name: "Productos",
    icon: Package,
    children: [
      { name: "Productos", href: "/productos" },
      { name: "Categorias", href: "/productos/categorias" },
    ],
  },
  {
    name: "Importaciones",
    icon: Ship,
    children: [{ name: "Embarques", href: "/importaciones" }],
  },
  {
    name: "Inventario",
    icon: Warehouse,
    children: [
      { name: "Stock", href: "/inventario" },
      { name: "Movimientos", href: "/inventario/movimientos" },
      { name: "Lotes", href: "/inventario/lotes" },
      { name: "Ajustes", href: "/inventario/ajustes" },
    ],
  },
  {
    name: "Ventas",
    icon: ShoppingCart,
    children: [
      { name: "Pedidos", href: "/ventas" },
      { name: "Remitos", href: "/ventas/remitos" },
    ],
  },
  {
    name: "Clientes",
    icon: Users,
    children: [
      { name: "Clientes", href: "/clientes" },
      { name: "Listas de Precios", href: "/clientes/listas-de-precios" },
    ],
  },
  { name: "Proveedores", href: "/proveedores", icon: Truck },
  {
    name: "Finanzas",
    icon: DollarSign,
    children: [
      { name: "Cuentas por Cobrar", href: "/finanzas/cuentas-por-cobrar" },
      { name: "Cuentas por Pagar", href: "/finanzas/cuentas-por-pagar" },
      { name: "Cashflow", href: "/finanzas/cashflow" },
      { name: "Rentabilidad", href: "/finanzas/rentabilidad" },
    ],
  },
  { name: "Facturacion", href: "/facturacion", icon: FileText },
  { name: "Reportes", href: "/reportes", icon: BarChart2 },
  { name: "Configuracion", href: "/configuracion", icon: Settings },
];

const workspaceNavigation: NavItem[] = [
  {
    name: "Workspace",
    icon: PanelsTopLeft,
    children: [
      { name: "Overview", href: "/workspace" },
      { name: "Agronova ops", href: "/workspace/agronova-ops" },
      { name: "Trimmeado", href: "/workspace/trimmeado" },
    ],
  },
];

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function workspaceIcon(href: string) {
  if (href.includes("agronova")) return BriefcaseBusiness;
  if (href.includes("trimmeado")) return Scissors;
  return PanelsTopLeft;
}

export function Sidebar({ user }: { user?: AuthUser }) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const safeUser = {
    name: user?.name || "Usuario",
    role: user?.role || "sin_rol",
  };

  const initials = getInitials(safeUser.name);

  const toggleMenu = (name: string) => {
    setOpenMenus((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const isActive = (href: string) => pathname === href;

  const isParentActive = (children: NavChild[]) =>
    children.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`));

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-white/10 bg-[#090b0f]/95 text-zinc-300 shadow-[18px_0_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
      <div className="flex h-16 items-center border-b border-white/10 px-4">
        <Link
          href="/dashboard"
          className="group flex w-full items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-white/[0.04]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400 shadow-[0_12px_28px_rgba(52,211,153,0.22)]">
            <span className="text-xs font-black tracking-tight text-zinc-950">AN</span>
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-white">
              AgroNova
            </p>
            <p className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
              ERP
            </p>
          </div>
        </Link>
      </div>

      <nav className="sidebar-scroll flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-3 px-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-600">
            Core ERP
          </p>
        </div>

        <ul className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const hasChildren = Boolean(item.children?.length);
            const activeParent = isParentActive(item.children || []);
            const isOpen =
              hasChildren &&
              (openMenus.includes(item.name) || activeParent);

            if (!hasChildren && item.href) {
              const active = isActive(item.href);

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all",
                      active
                        ? "bg-white/[0.09] text-white shadow-inner"
                        : "text-zinc-400 hover:bg-white/[0.045] hover:text-white"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-xl transition-colors",
                        active
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-white/[0.03] text-zinc-500 group-hover:text-zinc-200"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span className="truncate">{item.name}</span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => toggleMenu(item.name)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all",
                    activeParent
                      ? "bg-white/[0.075] text-white"
                      : "text-zinc-400 hover:bg-white/[0.045] hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-xl transition-colors",
                      activeParent
                        ? "bg-emerald-400/15 text-emerald-300"
                        : "bg-white/[0.03] text-zinc-500 group-hover:text-zinc-200"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <span className="flex-1 truncate text-left">{item.name}</span>

                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-zinc-600 transition-transform group-hover:text-zinc-300",
                      isOpen && "rotate-180 text-zinc-300"
                    )}
                  />
                </button>

                {isOpen && (
                  <ul className="mt-1 space-y-1 border-l border-white/10 pl-5 ml-6">
                    {(item.children || []).map((child) => {
                      const active = isActive(child.href);

                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={cn(
                              "block rounded-xl px-3 py-2 text-sm transition-all",
                              active
                                ? "bg-white/[0.08] text-white"
                                : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"
                            )}
                          >
                            {child.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <div className="my-5 border-t border-white/10" />

        <div className="mb-3 flex items-center justify-between px-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300">
            Workspace
          </p>

          <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2 py-0.5 text-[10px] font-medium text-amber-200">
            founders
          </span>
        </div>

        <ul className="space-y-1">
          {workspaceNavigation.map((item) => {
            const Icon = item.icon;
            const children = item.children || [];
            const activeParent = isParentActive(children);
            const isOpen = openMenus.includes(item.name) || activeParent;

            return (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => toggleMenu(item.name)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all",
                    activeParent
                      ? "bg-amber-300/12 text-amber-100 shadow-inner"
                      : "text-amber-200/80 hover:bg-amber-300/10 hover:text-amber-100"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-xl transition-colors",
                      activeParent
                        ? "bg-amber-300/18 text-amber-200"
                        : "bg-amber-300/8 text-amber-300/70 group-hover:text-amber-100"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <span className="flex-1 truncate text-left">{item.name}</span>

                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                {isOpen && (
                  <ul className="mt-1 space-y-1 border-l border-amber-300/15 pl-5 ml-6">
                    {children.map((child) => {
                      const ChildIcon = workspaceIcon(child.href);
                      const active = isActive(child.href);

                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={cn(
                              "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                              active
                                ? "bg-amber-400 text-zinc-950 shadow-[0_10px_28px_rgba(245,158,11,0.18)]"
                                : "text-amber-200/70 hover:bg-amber-300/10 hover:text-amber-100"
                            )}
                          >
                            <ChildIcon className="h-3.5 w-3.5" />
                            <span className="truncate">{child.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/10 p-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-800 shadow-inner">
              <span className="text-xs font-semibold text-zinc-200">{initials}</span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {safeUser.name}
              </p>
              <p className="truncate text-xs capitalize text-zinc-500">
                {safeUser.role}
              </p>
            </div>
          </div>

          <Link
            href="/logout"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-200"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </Link>
        </div>
      </div>
    </aside>
  );
}

