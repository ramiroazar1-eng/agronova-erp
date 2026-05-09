import { createAgronovaTask } from "@/lib/workspace/actions";

export function AgronovaTaskForm() {
  async function action(formData: FormData) {
    "use server";

    await createAgronovaTask({
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      assignedTo: formData.get("assignedTo") === "Hernan" ? "Hernan" : "Ramiro",
      taskDate: String(formData.get("taskDate") ?? new Date().toISOString().slice(0, 10)),
      priority:
        formData.get("priority") === "alta"
          ? "alta"
          : formData.get("priority") === "baja"
            ? "baja"
            : "media",
    });
  }

  return (
    <form action={action} className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
      <h2 className="text-base font-semibold text-white">Nueva tarea Agronova</h2>

      <div className="mt-4 space-y-3">
        <input
          name="title"
          required
          placeholder="Ej: revisar proveedor de packaging"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60"
        />

        <textarea
          name="description"
          placeholder="Detalle opcional"
          rows={3}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60"
        />

        <div className="grid gap-3 sm:grid-cols-3">
          <select
            name="assignedTo"
            className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60"
          >
            <option value="Ramiro">Ramiro</option>
            <option value="Hernan">Hernan</option>
          </select>

          <select
            name="priority"
            className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60"
          >
            <option value="media">Media</option>
            <option value="alta">Alta</option>
            <option value="baja">Baja</option>
          </select>

          <input
            name="taskDate"
            type="date"
            defaultValue={new Date().toISOString().slice(0, 10)}
            className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-500/60"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
        >
          Crear tarea
        </button>
      </div>
    </form>
  );
}
