import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Dot,
  Info,
} from "lucide-react";
import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { WorkspaceSectionHeader } from "@/components/workspace/workspace-section-header";
import { WorkspaceSubnav } from "@/components/workspace/workspace-subnav";
import { getWorkspaceOverview } from "@/lib/workspace/queries";
import { cn } from "@/lib/utils";

function getTomorrowDateString() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return tomorrow.toISOString().slice(0, 10);
}

function formatAction(action: string) {
  return action
    .replaceAll("_", " ")
    .replace(/^./, (char) => char.toUpperCase());
}

function getActivitySeverity(item: object) {
  if ("severity" in item && typeof item.severity === "string") {
    return item.severity;
  }

  return "info";
}

function getActivityCreatedAt(item: object) {
  if ("createdAt" in item && item.createdAt) {
    return item.createdAt;
  }

  return null;
}

function formatRelativeTime(value: unknown) {
  if (!value) return "Sin fecha";

  const date = new Date(String(value));
  const diffMs = Date.now() - date.getTime();

  if (!Number.isFinite(diffMs)) return "Sin fecha";

  const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));

  if (diffMinutes < 1) return "Ahora";
  if (diffMinutes < 60) return `Hace ${diffMinutes} min`;

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) return `Hace ${diffHours} h`;

  const diffDays = Math.floor(diffHours / 24);

  return `Hace ${diffDays} d`;
}

function getSeverityClasses(severity: string) {
  if (severity === "success") {
    return {
      dot: "bg-emerald-400",
      badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
      icon: "text-emerald-300",
    };
  }

  if (severity === "warning") {
    return {
      dot: "bg-amber-400",
      badge: "border-amber-400/20 bg-amber-400/10 text-amber-300",
      icon: "text-amber-300",
    };
  }

  if (severity === "critical") {
    return {
      dot: "bg-red-400",
      badge: "border-red-400/20 bg-red-400/10 text-red-300",
      icon: "text-red-300",
    };
  }

  return {
    dot: "bg-sky-400",
    badge: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    icon: "text-sky-300",
  };
}

function ActivityIcon({ severity }: { severity: string }) {
  if (severity === "success") return <CheckCircle2 className="h-4 w-4" />;
  if (severity === "warning") return <AlertTriangle className="h-4 w-4" />;
  if (severity === "critical") return <AlertTriangle className="h-4 w-4" />;

  return <Info className="h-4 w-4" />;
}

export default async function WorkspacePage() {
  const data = await getWorkspaceOverview();

  const tomorrowDate = getTomorrowDateString();

  const newLeads = data.trimmeadoActiveLeads.filter(
    (lead) => lead.status === "nuevo"
  );

  const bookingsTomorrow = data.trimmeadoUpcomingBookings.filter(
    (booking) => booking.workDate === tomorrowDate
  );

  const bookingsWithoutTime = data.trimmeadoUpcomingBookings.filter(
    (booking) => !booking.startTime
  );

  return (
    <div className="space-y-8">
      <WorkspaceSectionHeader
        eyebrow="Workspace"
        title="Workspace"
        description="Hub operativo diario separado del ERP principal. Gestión rápida de tareas, leads, reservas y actividad del equipo."
      />

      <WorkspaceSubnav active="overview" />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <WorkspaceCard
          title="Agronova pendientes"
          value={data.agronovaPendingTasks.length}
        />

        <WorkspaceCard
          title="Trimmeado pendientes"
          value={data.trimmeadoPendingTasks.length}
          tone="amber"
        />

        <WorkspaceCard
          title="Leads activos"
          value={data.trimmeadoActiveLeads.length}
          tone="amber"
        />

        <WorkspaceCard
          title="Reservas próximas"
          value={data.trimmeadoUpcomingBookings.length}
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-5">
              <p className="text-xs uppercase tracking-wide text-amber-300">
                Leads nuevos
              </p>

              <p className="mt-3 text-4xl font-semibold text-white">
                {newLeads.length}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Pendientes de contacto.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#171a20] p-5">
              <p className="text-xs uppercase tracking-wide text-zinc-400">
                Reservas mañana
              </p>

              <p className="mt-3 text-4xl font-semibold text-white">
                {bookingsTomorrow.length}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Operación próxima.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#171a20] p-5">
              <p className="text-xs uppercase tracking-wide text-zinc-400">
                Sin horario
              </p>

              <p className="mt-3 text-4xl font-semibold text-white">
                {bookingsWithoutTime.length}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Reservas incompletas.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171a20] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Próximas reservas
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  Vista rápida de la agenda de Trimmeado.
                </p>
              </div>

              <Link
                href="/workspace/trimmeado"
                className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                Abrir Trimmeado
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {data.trimmeadoUpcomingBookings.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  No hay reservas próximas.
                </p>
              ) : (
                data.trimmeadoUpcomingBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-xl border border-white/10 bg-black/15 p-4"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {booking.clientName}
                        </p>

                        <p className="mt-1 text-xs text-zinc-500">
                          {booking.workDate}
                          {booking.startTime
                            ? ` · ${booking.startTime}`
                            : " · Sin horario"}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300">
                          {booking.status}
                        </span>

                        {booking.estimatedKg ? (
                          <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-zinc-300">
                            {booking.estimatedKg} kg
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-[#171a20] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                  <Activity className="h-5 w-5 text-amber-300" />
                  Actividad reciente
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  Timeline operativo combinado del equipo.
                </p>
              </div>
            </div>

            <div className="mt-5">
              {data.recentActivity.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/10 bg-black/10 p-5">
                  <p className="text-sm text-zinc-500">
                    Todavía no hay actividad registrada.
                  </p>
                </div>
              ) : (
                <div className="relative space-y-0">
                  <div className="absolute bottom-3 left-[15px] top-3 w-px bg-white/10" />

                  {data.recentActivity.map((item) => {
                    const severity = getActivitySeverity(item);
                    const styles = getSeverityClasses(severity);
                    const createdAt = getActivityCreatedAt(item);

                    return (
                      <div
                        key={`${item.project}-${item.id}`}
                        className="relative flex gap-3 pb-4 last:pb-0"
                      >
                        <div
                          className={cn(
                            "relative z-10 mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#171a20]",
                            styles.icon
                          )}
                        >
                          <span
                            className={cn(
                              "absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-[#171a20]",
                              styles.dot
                            )}
                          />
                          <ActivityIcon severity={severity} />
                        </div>

                        <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/15 p-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-white">
                                {item.person}
                              </p>

                              <p className="mt-0.5 text-sm text-zinc-300">
                                {formatAction(item.action)}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                                  styles.badge
                                )}
                              >
                                {item.project}
                              </span>

                              <span className="flex items-center gap-1 text-[11px] text-zinc-500">
                                <Clock3 className="h-3 w-3" />
                                {formatRelativeTime(createdAt)}
                              </span>
                            </div>
                          </div>

                          {item.entityLabel ? (
                            <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                              <Dot className="h-4 w-4 text-zinc-600" />
                              <span className="truncate">{item.entityLabel}</span>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171a20] p-6">
            <h2 className="text-lg font-semibold text-white">
              Estado operativo
            </h2>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-white/10 bg-black/15 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Agronova Ops
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Tareas y operación interna.
                    </p>
                  </div>

                  <Link
                    href="/workspace/agronova-ops"
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10"
                  >
                    Abrir
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Trimmeado
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Leads, reservas y agenda.
                    </p>
                  </div>

                  <Link
                    href="/workspace/trimmeado"
                    className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300 hover:bg-amber-500/20"
                  >
                    Abrir
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
