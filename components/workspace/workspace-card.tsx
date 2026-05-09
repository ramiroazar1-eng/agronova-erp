import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type WorkspaceCardProps = {
  title: string;
  description?: string;
  href?: string;
  eyebrow?: string;
  value?: string | number;
  tone?: "amber" | "zinc";
  children?: React.ReactNode;
};

export function WorkspaceCard({
  title,
  description,
  href,
  eyebrow,
  value,
  tone = "zinc",
  children,
}: WorkspaceCardProps) {
  const content = (
    <div
      className={cn(
        "group rounded-2xl border p-5 transition-all duration-150",
        tone === "amber"
          ? "border-amber-500/20 bg-[#1a1d22] hover:border-amber-400/35"
          : "border-white/10 bg-[#171a20] hover:border-white/15"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {eyebrow ? (
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
              {eyebrow}
            </p>
          ) : null}

          <h3 className="text-base font-semibold tracking-tight text-zinc-100">
            {title}
          </h3>

          {description ? (
            <p className="mt-1.5 text-sm leading-6 text-zinc-400">
              {description}
            </p>
          ) : null}
        </div>

        {value !== undefined ? (
          <div
            className={cn(
              "rounded-xl border px-4 py-3 text-right",
              tone === "amber"
                ? "border-amber-400/20 bg-amber-400/10"
                : "border-white/10 bg-black/20"
            )}
          >
            <p className="text-2xl font-semibold tabular-nums tracking-tight text-zinc-50">
              {value}
            </p>
          </div>
        ) : null}
      </div>

      {children ? <div className="mt-5">{children}</div> : null}

      {href ? (
        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-amber-300">
          Abrir módulo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      ) : null}
    </div>
  );

  if (!href) return content;

  return <Link href={href}>{content}</Link>;
}
