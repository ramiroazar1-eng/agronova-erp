"use client";

import { useTransition } from "react";

type CompleteTaskButtonProps = {
  taskId: string;
  project: "agronova" | "trimmeado";
  action: (taskId: string, person?: string) => Promise<unknown>;
};

export function CompleteTaskButton({
  taskId,
  project,
  action,
}: CompleteTaskButtonProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        startTransition(() => {
          void action(taskId, "Ramiro");
        });
      }}
      className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPending
        ? "Cerrando..."
        : project === "agronova"
          ? "Completar"
          : "Completar"}
    </button>
  );
}
