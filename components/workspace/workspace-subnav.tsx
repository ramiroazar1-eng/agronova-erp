import Link from "next/link";
import { BriefcaseBusiness, Clock3, LayoutGrid, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { name: "Overview", href: "/workspace", icon: LayoutGrid },
  { name: "Agronova ops", href: "/workspace/agronova-ops", icon: BriefcaseBusiness },
  { name: "Trimmeado", href: "/workspace/trimmeado", icon: Scissors },
  { name: "Horas", href: "/workspace/horas", icon: Clock3 },
];

type WorkspaceSubnavProps = {
  active: "overview" | "agronova-ops" | "trimmeado" | "horas";
};

export function WorkspaceSubnav({ active }: WorkspaceSubnavProps) {
  return (
    <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#171a20] p-2">
      {items.map((item) => {
        const Icon = item.icon;
        const key = item.href.split("/").pop() || "overview";
        const isActive = active === key || (active === "overview" && item.href === "/workspace");

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-amber-500 text-zinc-950"
                : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
            )}
          >
            <Icon className="h-4 w-4" />
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
