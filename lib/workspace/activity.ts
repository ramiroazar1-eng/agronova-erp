"use server";

import { db } from "@/lib/db";
import {
  workspaceAgronovaActivity,
  workspaceTrimmeadoActivity,
} from "@/lib/db/schema";

type WorkspaceProject = "agronova" | "trimmeado";

type ActivitySeverity = "info" | "warning" | "success" | "critical";

type LogWorkspaceActivityInput = {
  project: WorkspaceProject;
  person: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  entityLabel?: string | null;
  severity?: ActivitySeverity;
  metadata?: Record<string, unknown> | null;
};

export async function logWorkspaceActivity(input: LogWorkspaceActivityInput) {
  const values = {
    person: input.person,
    action: input.action,
    entityType: input.entityType,
    entityId: input.entityId ?? null,
    entityLabel: input.entityLabel ?? null,
    severity: input.severity ?? "info",
    metadata: input.metadata ?? null,
  };

  if (input.project === "agronova") {
    await db.insert(workspaceAgronovaActivity).values(values);
    return;
  }

  await db.insert(workspaceTrimmeadoActivity).values(values);
}
