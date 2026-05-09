import { BookingStatusButton } from "@/components/workspace/booking-status-button";
import { CompleteTaskButton } from "@/components/workspace/complete-task-button";
import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { WorkspaceSectionHeader } from "@/components/workspace/workspace-section-header";
import { WorkspaceSubnav } from "@/components/workspace/workspace-subnav";
import {
  completeTrimmeadoTask,
  updateTrimmeadoBookingStatus,
} from "@/lib/workspace/actions";
import { getTrimmeadoWorkspace } from "@/lib/workspace/queries";
import {
  TrimmeadoBookingForm,
  TrimmeadoClientLeadForm,
  TrimmeadoTaskForm,
} from "./TrimmeadoForms";

function formatBookingStatus(status: string) {
  const labels: Record<string, string> = {
    reservado: "Reservado",
    confirmado: "Confirmado",
    cancelado: "Cancelado",
    finalizado: "Finalizado",
  };

  return labels[status] ?? status;
}

function getWeekDayLabel(dateValue: string) {
  const date = new Date(`${dateValue}T12:00:00`);

  const formatter = new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
  });

  return formatter.format(date);
}

function getTomorrowDateString() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return tomorrow.toISOString().slice(0, 10);
}

export default async function TrimmeadoPage() {
  const data = await getTrimmeadoWorkspace();

  const pendingTasks = data.tasks.filter(
    (task) => task.status === "pendiente"
  );

  const newLeads = data.leads.filter(
    (lead) => lead.status === "nuevo"
  );

  const activeLeads = data.leads.filter(
    (lead) => lead.status !== "perdido"
  );

  const activeBookings = data.bookings.filter(
    (booking) => booking.status !== "cancelado"
  );

  const cancelledBookings = data.bookings.filter(
    (booking) => booking.status === "cancelado"
  );

  const tomorrowDate = getTomorrowDateString();

  const bookingsTomorrow = activeBookings.filter(
    (booking) => booking.workDate === tomorrowDate
  );

  const bookingsWithoutTime = activeBookings.filter(
    (booking) => !booking.startTime
  );

  const bookingsPendingFinalize = activeBookings.filter(
    (booking) =>
      booking.status === "confirmado" ||
      booking.status === "reservado"
  );

  const bookingsByDate = activeBookings.reduce<
    Record<string, typeof activeBookings>
  >((acc, booking) => {
    const key = booking.workDate;

    acc[key] = acc[key] ?? [];
    acc[key].push(booking);

    return acc;
  }, {});

  const sortedBookingDates = Object.keys(bookingsByDate).sort((a, b) =>
    a.localeCompare(b)
  );

  return (
    <div className="space-y-8">
      <WorkspaceSectionHeader
        eyebrow="Workspace / Trimmeado"
        title="Trimmeado"
        description="Flujo simple: Juan carga cliente y consulta; Ramiro contacta, reserva fecha y opera el calendario interno."
      />

      <WorkspaceSubnav active="trimmeado" />

      <section className="grid gap-4 md:grid-cols-4">
        <WorkspaceCard
          title="Leads nuevos"
          value={newLeads.length}
          tone="amber"
        />

        <WorkspaceCard
          title="Leads activos"
          value={activeLeads.length}
          tone="amber"
        />

        <WorkspaceCard
          title="Reservas activas"
          value={activeBookings.length}
        />

        <WorkspaceCard
          title="Tareas pendientes"
          value={pendingTasks.length}
        />
      </section>

      <WorkspaceCard
        title="Alertas operativas"
        description="Resumen rápido de cosas que requieren atención."
        tone="amber"
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <p className="text-xs uppercase tracking-wide text-amber-300">
              Leads nuevos
            </p>

            <p className="mt-2 text-3xl font-semibold text-white">
              {newLeads.length}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Pendientes de contacto.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-400">
              Reservas mañana
            </p>

            <p className="mt-2 text-3xl font-semibold text-white">
              {bookingsTomorrow.length}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Trabajos próximos.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-400">
              Sin horario
            </p>

            <p className="mt-2 text-3xl font-semibold text-white">
              {bookingsWithoutTime.length}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Reservas incompletas.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-400">
              Pendientes cierre
            </p>

            <p className="mt-2 text-3xl font-semibold text-white">
              {bookingsPendingFinalize.length}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Confirmadas o reservadas.
            </p>
          </div>
        </div>
      </WorkspaceCard>

      <section className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <TrimmeadoClientLeadForm />
          <TrimmeadoTaskForm />
        </div>

        <div className="space-y-5">
          <WorkspaceCard
            title="Leads para contactar"
            description="Bandeja principal de Ramiro."
            tone="amber"
          >
            <div className="space-y-3">
              {newLeads.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  No hay leads nuevos pendientes.
                </p>
              ) : (
                newLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-xl border border-amber-500/15 bg-zinc-950/80 p-4"
                  >
                    <p className="text-sm font-semibold text-white">
                      {lead.clientName}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      {lead.contactSource}
                      {lead.phone ? ` · ${lead.phone}` : ""}
                    </p>

                    {lead.message ? (
                      <p className="mt-3 text-sm leading-6 text-zinc-300">
                        {lead.message}
                      </p>
                    ) : null}

                    {lead.clientId ? (
                      <TrimmeadoBookingForm
                        clientId={lead.clientId}
                        leadId={lead.id}
                        clientName={lead.clientName}
                        estimatedKg={lead.estimatedKg}
                      />
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </WorkspaceCard>

          <WorkspaceCard
            title="Agenda semanal"
            description="Reservas agrupadas por fecha."
            tone="amber"
          >
            <div className="space-y-4">
              {sortedBookingDates.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  Todavía no hay agenda cargada.
                </p>
              ) : (
                sortedBookingDates.map((date) => (
                  <div
                    key={date}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold capitalize text-white">
                        {getWeekDayLabel(date)}
                      </h3>

                      <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300">
                        {bookingsByDate[date].length} reserva/s
                      </span>
                    </div>

                    <div className="space-y-2">
                      {bookingsByDate[date].map((booking) => (
                        <div
                          key={booking.id}
                          className="rounded-lg border border-zinc-800 bg-zinc-950 p-3"
                        >
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="text-sm font-medium text-white">
                                {booking.clientName}
                              </p>

                              <p className="mt-1 text-xs text-zinc-500">
                                {booking.startTime
                                  ? booking.startTime
                                  : "Sin horario"}

                                {booking.endTime
                                  ? `-${booking.endTime}`
                                  : ""}

                                {booking.estimatedKg
                                  ? ` · ${booking.estimatedKg} kg`
                                  : ""}
                              </p>
                            </div>

                            <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300">
                              {formatBookingStatus(booking.status)}
                            </span>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {booking.status === "reservado" ? (
                              <BookingStatusButton
                                bookingId={booking.id}
                                status="confirmado"
                                label="Confirmar"
                                action={updateTrimmeadoBookingStatus}
                              />
                            ) : null}

                            {booking.status !== "finalizado" ? (
                              <BookingStatusButton
                                bookingId={booking.id}
                                status="finalizado"
                                label="Finalizar"
                                action={updateTrimmeadoBookingStatus}
                              />
                            ) : null}

                            <BookingStatusButton
                              bookingId={booking.id}
                              status="cancelado"
                              label="Cancelar"
                              action={updateTrimmeadoBookingStatus}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {cancelledBookings.length > 0 ? (
              <p className="mt-4 text-xs text-zinc-600">
                {cancelledBookings.length} reserva/s cancelada/s ocultas.
              </p>
            ) : null}
          </WorkspaceCard>

          <WorkspaceCard
            title="Tareas Trimmeado"
            description="Acciones pendientes."
          >
            <div className="space-y-3">
              {data.tasks.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  No hay tareas cargadas.
                </p>
              ) : (
                data.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {task.title}
                          </p>

                          {task.description ? (
                            <p className="mt-1 text-sm leading-6 text-zinc-400">
                              {task.description}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300">
                            {task.assignedTo}
                          </span>

                          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300">
                            {task.priority}
                          </span>

                          <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300">
                            {task.status}
                          </span>
                        </div>
                      </div>

                      {task.status === "pendiente" ? (
                        <div className="flex justify-end">
                          <CompleteTaskButton
                            taskId={task.id}
                            project="trimmeado"
                            action={completeTrimmeadoTask}
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))
              )}
            </div>
          </WorkspaceCard>
        </div>
      </section>
    </div>
  );
}



