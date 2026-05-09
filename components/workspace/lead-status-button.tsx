"use client";

import { useTransition } from "react";

type LeadStatus = "nuevo" | "contactado" | "avanzado" | "perdido";

type LeadStatusButtonProps = {
  leadId: string;
  status: LeadStatus;
  label: string;
  action: (leadId: string, status: LeadStatus, person?: string) => Promise<unknown>;
};

export function LeadStatusButton({
  leadId,
  status,
  label,
  action,
}: LeadStatusButtonProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        startTransition(() => {
          void action(leadId, status, "Ramiro");
        });
      }}
      className={
        status === "perdido"
          ? "rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          : status === "contactado"
            ? "rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300 transition-colors hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            : "rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      }
    >
      {isPending ? "Actualizando..." : label}
    </button>
  );
}
