import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { WorkspaceSectionHeader } from "@/components/workspace/workspace-section-header";
import { WorkspaceSubnav } from "@/components/workspace/workspace-subnav";
import { CompleteTaskButton } from "@/components/workspace/complete-task-button";
import {
  completeAgronovaTask,
} from "@/lib/workspace/actions";
import { getAgronovaOpsWorkspace } from "@/lib/workspace/queries";
import { AgronovaTaskForm } from "./AgronovaTaskForm";

export default async function AgronovaOpsPage() {
  const data = await getAgronovaOpsWorkspace();

  const pendingTasks = data.tasks.filter((task) => task.status === "pendiente");
  const completedTasks = data.tasks.filter((task) => task.status === "completada");

  return (
    <div className="space-y-8">
      <WorkspaceSectionHeader
        eyebrow="Workspace / Agronova"
        title="Agronova ops"
        description="Operación interna del ERP y negocio tecnológico: tareas, seguimiento diario y actividad reciente del equipo."
      />

      <WorkspaceSubnav active="agronova-ops" />

      <section className="grid gap-4 md:grid-cols-3">
        <WorkspaceCard title="Pendientes" value={pendingTasks.length} tone="amber" />
        <WorkspaceCard title="Completadas" value={completedTasks.length} />
        <WorkspaceCard title="Actividad" value={data.activity.length} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <AgronovaTaskForm />

          <WorkspaceCard title="Actividad reciente" description="Movimientos operativos de Agronova.">
            <div className="space-y-3">
              {data.activity.length === 0 ? (
                <p className="text-sm text-zinc-500">Todavía no hay actividad.</p>
              ) : (
                data.activity.map((item) => (
                  <div key={item.id} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
                    <p className="text-sm text-white">
                      <span className="font-medium">{item.person}</span>{" "}
                      <span className="text-zinc-400">{item.action.replaceAll("_", " ")}</span>
                    </p>

                    {item.entityLabel ? (
                      <p className="mt-1 text-xs text-zinc-500">{item.entityLabel}</p>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </WorkspaceCard>
        </div>

        <WorkspaceCard title="Tareas Agronova" description="Backlog operativo activo.">
          <div className="space-y-3">
            {data.tasks.length === 0 ? (
              <p className="text-sm text-zinc-500">No hay tareas cargadas.</p>
            ) : (
              data.tasks.map((task) => (
                <div key={task.id} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{task.title}</p>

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
                          project="agronova"
                          action={completeAgronovaTask}
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </WorkspaceCard>
      </section>
    </div>
  );
}
