import { createTrimmeadoBooking, createTrimmeadoClientLead, createTrimmeadoTask } from "@/lib/workspace/actions";

export function TrimmeadoClientLeadForm() {
  async function action(formData: FormData) {
    "use server";

    const estimatedKgRaw = String(formData.get("estimatedKg") ?? "").trim();

    await createTrimmeadoClientLead({
      clientName: String(formData.get("clientName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      instagramHandle: String(formData.get("instagramHandle") ?? ""),
      source:
        formData.get("source") === "whatsapp"
          ? "whatsapp"
          : formData.get("source") === "referido"
            ? "referido"
            : formData.get("source") === "otro"
              ? "otro"
              : "instagram",
      message: String(formData.get("message") ?? ""),
      estimatedKg: estimatedKgRaw ? Number(estimatedKgRaw) : undefined,
      preferredDates: String(formData.get("preferredDates") ?? ""),
      notes: String(formData.get("notes") ?? ""),
      createdBy: "Juan",
    });
  }

  return (
    <form action={action} className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
      <h2 className="text-base font-semibold text-white">Nuevo cliente / lead</h2>
      <p className="mt-1 text-sm text-zinc-400">Carga pensada para Juan: contacto, consulta y datos mínimos.</p>

      <div className="mt-4 space-y-3">
        <input name="clientName" required placeholder="Nombre / alias del cliente" className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />

        <div className="grid gap-3 sm:grid-cols-3">
          <select name="source" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60">
            <option value="instagram">Instagram</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="referido">Referido</option>
            <option value="otro">Otro</option>
          </select>
          <input name="instagramHandle" placeholder="@usuario" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />
          <input name="phone" placeholder="Teléfono" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />
        </div>

        <textarea name="message" placeholder="Qué pidió / qué consultó" rows={3} className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />

        <div className="grid gap-3 sm:grid-cols-2">
          <input name="estimatedKg" type="number" min="0" step="0.01" placeholder="Kg estimados" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />
          <input name="preferredDates" placeholder="Fechas tentativas / disponibilidad" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />
        </div>

        <textarea name="notes" placeholder="Notas internas" rows={2} className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />

        <button type="submit" className="w-full rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400">
          Cargar lead para Ramiro
        </button>
      </div>
    </form>
  );
}

export function TrimmeadoBookingForm({
  clientId,
  leadId,
  clientName,
  estimatedKg,
}: {
  clientId: string;
  leadId: string;
  clientName: string;
  estimatedKg?: string | null;
}) {
  async function action(formData: FormData) {
    "use server";

    const estimatedKgRaw = String(formData.get("estimatedKg") ?? "").trim();

    await createTrimmeadoBooking({
      clientId: String(formData.get("clientId") ?? ""),
      leadId: String(formData.get("leadId") ?? ""),
      clientName: String(formData.get("clientName") ?? ""),
      workDate: String(formData.get("workDate") ?? ""),
      startTime: String(formData.get("startTime") ?? ""),
      endTime: String(formData.get("endTime") ?? ""),
      estimatedKg: estimatedKgRaw ? Number(estimatedKgRaw) : undefined,
      notes: String(formData.get("notes") ?? ""),
      createdBy: "Ramiro",
    });
  }

  return (
    <form action={action} className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
      <input type="hidden" name="clientId" value={clientId} />
      <input type="hidden" name="leadId" value={leadId} />
      <input type="hidden" name="clientName" value={clientName} />

      <div className="grid gap-2 sm:grid-cols-4">
        <input name="workDate" required type="date" className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-2 text-xs text-white outline-none focus:border-amber-500/60" />
        <input name="startTime" type="time" className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-2 text-xs text-white outline-none focus:border-amber-500/60" />
        <input name="endTime" type="time" className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-2 text-xs text-white outline-none focus:border-amber-500/60" />
        <input name="estimatedKg" defaultValue={estimatedKg ?? ""} type="number" min="0" step="0.01" placeholder="Kg" className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-2 text-xs text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />
      </div>

      <textarea name="notes" placeholder="Notas de reserva" rows={2} className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-2 text-xs text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />

      <button type="submit" className="mt-2 rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400">
        Reservar fecha
      </button>
    </form>
  );
}

export function TrimmeadoTaskForm() {
  async function action(formData: FormData) {
    "use server";

    await createTrimmeadoTask({
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      assignedTo: formData.get("assignedTo") === "Hernan" ? "Hernan" : "Ramiro",
      taskDate: String(formData.get("taskDate") ?? new Date().toISOString().slice(0, 10)),
      priority: formData.get("priority") === "alta" ? "alta" : formData.get("priority") === "baja" ? "baja" : "media",
    });
  }

  return (
    <form action={action} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h2 className="text-base font-semibold text-white">Nueva tarea Trimmeado</h2>

      <div className="mt-4 space-y-3">
        <input name="title" required placeholder="Ej: responder consulta de Instagram" className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />
        <textarea name="description" placeholder="Detalle opcional" rows={3} className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60" />

        <div className="grid gap-3 sm:grid-cols-3">
          <select name="assignedTo" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60">
            <option value="Ramiro">Ramiro</option>
            <option value="Hernan">Hernan</option>
          </select>
          <select name="priority" className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60">
            <option value="media">Media</option>
            <option value="alta">Alta</option>
            <option value="baja">Baja</option>
          </select>
          <input name="taskDate" type="date" defaultValue={new Date().toISOString().slice(0, 10)} className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60" />
        </div>

        <button type="submit" className="w-full rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400">
          Crear tarea
        </button>
      </div>
    </form>
  );
}
