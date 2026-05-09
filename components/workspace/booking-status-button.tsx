"use client";

import { useTransition } from "react";

type BookingStatus = "reservado" | "confirmado" | "cancelado" | "finalizado";

type BookingStatusButtonProps = {
  bookingId: string;
  status: BookingStatus;
  label: string;
  action: (bookingId: string, status: BookingStatus, person?: string) => Promise<unknown>;
};

export function BookingStatusButton({
  bookingId,
  status,
  label,
  action,
}: BookingStatusButtonProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        startTransition(() => {
          void action(bookingId, status, "Ramiro");
        });
      }}
      className={
        status === "cancelado"
          ? "rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          : status === "finalizado"
            ? "rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            : "rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      }
    >
      {isPending ? "Actualizando..." : label}
    </button>
  );
}
