"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import {
  workspaceAgronovaHours,
  workspaceAgronovaTasks,
  workspaceTrimmeadoBookings,
  workspaceTrimmeadoClients,
  workspaceTrimmeadoHours,
  workspaceTrimmeadoLeads,
  workspaceTrimmeadoTasks,
} from "@/lib/db/schema";
import { logWorkspaceActivity } from "@/lib/workspace/activity";
import type {
  TrimmeadoBookingInput,
  TrimmeadoClientLeadInput,
  WorkspaceHoursInput,
  WorkspaceTaskInput,
} from "@/lib/workspace/types";

function normalizeOptionalText(value?: string) {
  const clean = value?.trim();
  return clean ? clean : null;
}

function normalizeHours(value: number) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error("Las horas deben ser mayores a 0.");
  }

  return value.toFixed(2);
}

function normalizeKg(value?: number) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  return value.toFixed(2);
}

export async function createAgronovaTask(input: WorkspaceTaskInput) {
  const title = input.title.trim();

  const [task] = await db
    .insert(workspaceAgronovaTasks)
    .values({
      title,
      description: normalizeOptionalText(input.description),
      assignedTo: input.assignedTo,
      status: input.status ?? "pendiente",
      taskDate: input.taskDate,
      priority: input.priority ?? "media",
    })
    .returning();

  await logWorkspaceActivity({
    project: "agronova",
    person: input.assignedTo,
    action: "creo_tarea",
    entityType: "task",
    entityId: task.id,
    entityLabel: title,
    severity: "info",
    metadata: {
      assignedTo: input.assignedTo,
      taskDate: input.taskDate,
      priority: input.priority ?? "media",
      status: input.status ?? "pendiente",
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/agronova-ops");

  return task;
}

export async function createTrimmeadoTask(input: WorkspaceTaskInput) {
  const title = input.title.trim();

  const [task] = await db
    .insert(workspaceTrimmeadoTasks)
    .values({
      title,
      description: normalizeOptionalText(input.description),
      assignedTo: input.assignedTo,
      status: input.status ?? "pendiente",
      taskDate: input.taskDate,
      priority: input.priority ?? "media",
    })
    .returning();

  await logWorkspaceActivity({
    project: "trimmeado",
    person: input.assignedTo,
    action: "creo_tarea",
    entityType: "task",
    entityId: task.id,
    entityLabel: title,
    severity: "info",
    metadata: {
      assignedTo: input.assignedTo,
      taskDate: input.taskDate,
      priority: input.priority ?? "media",
      status: input.status ?? "pendiente",
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return task;
}

export async function completeAgronovaTask(taskId: string, person = "Ramiro") {
  const [task] = await db
    .update(workspaceAgronovaTasks)
    .set({
      status: "completada",
      updatedAt: new Date(),
    })
    .where(eq(workspaceAgronovaTasks.id, taskId))
    .returning();

  if (task) {
    await logWorkspaceActivity({
      project: "agronova",
      person,
      action: "completo_tarea",
      entityType: "task",
      entityId: task.id,
      entityLabel: task.title,
      severity: "success",
      metadata: {
        status: "completada",
        assignedTo: task.assignedTo,
        taskDate: task.taskDate,
      },
    });
  }

  revalidatePath("/workspace");
  revalidatePath("/workspace/agronova-ops");

  return task;
}

export async function completeTrimmeadoTask(taskId: string, person = "Ramiro") {
  const [task] = await db
    .update(workspaceTrimmeadoTasks)
    .set({
      status: "completada",
      updatedAt: new Date(),
    })
    .where(eq(workspaceTrimmeadoTasks.id, taskId))
    .returning();

  if (task) {
    await logWorkspaceActivity({
      project: "trimmeado",
      person,
      action: "completo_tarea",
      entityType: "task",
      entityId: task.id,
      entityLabel: task.title,
      severity: "success",
      metadata: {
        status: "completada",
        assignedTo: task.assignedTo,
        taskDate: task.taskDate,
      },
    });
  }

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return task;
}

export async function createAgronovaHours(input: WorkspaceHoursInput) {
  const normalizedHours = normalizeHours(input.hours);

  const [entry] = await db
    .insert(workspaceAgronovaHours)
    .values({
      person: input.person,
      workDate: input.workDate,
      hours: normalizedHours,
      notes: normalizeOptionalText(input.notes),
    })
    .returning();

  await logWorkspaceActivity({
    project: "agronova",
    person: input.person,
    action: "registro_horas",
    entityType: "hours",
    entityId: entry.id,
    entityLabel: `${normalizedHours}h`,
    severity: "info",
    metadata: {
      workDate: input.workDate,
      hours: normalizedHours,
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/agronova-ops");

  return entry;
}

export async function createTrimmeadoHours(input: WorkspaceHoursInput) {
  const normalizedHours = normalizeHours(input.hours);

  const [entry] = await db
    .insert(workspaceTrimmeadoHours)
    .values({
      person: input.person,
      workDate: input.workDate,
      hours: normalizedHours,
      notes: normalizeOptionalText(input.notes),
    })
    .returning();

  await logWorkspaceActivity({
    project: "trimmeado",
    person: input.person,
    action: "registro_horas",
    entityType: "hours",
    entityId: entry.id,
    entityLabel: `${normalizedHours}h`,
    severity: "info",
    metadata: {
      workDate: input.workDate,
      hours: normalizedHours,
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return entry;
}

export async function createTrimmeadoClientLead(input: TrimmeadoClientLeadInput) {
  const clientName = input.clientName.trim();
  const createdBy = input.createdBy?.trim() || "Juan";
  const source = input.source ?? "instagram";

  const [client] = await db
    .insert(workspaceTrimmeadoClients)
    .values({
      name: clientName,
      phone: normalizeOptionalText(input.phone),
      instagramHandle: normalizeOptionalText(input.instagramHandle),
      source,
      notes: normalizeOptionalText(input.notes),
      createdBy,
      owner: "Ramiro",
    })
    .returning();

  const [lead] = await db
    .insert(workspaceTrimmeadoLeads)
    .values({
      clientId: client.id,
      clientName,
      contactSource: source,
      contactHandle: normalizeOptionalText(input.instagramHandle),
      phone: normalizeOptionalText(input.phone),
      status: "nuevo",
      message: normalizeOptionalText(input.message),
      estimatedKg: normalizeKg(input.estimatedKg),
      preferredDates: normalizeOptionalText(input.preferredDates),
      notes: normalizeOptionalText(input.notes),
      assignedTo: "Ramiro",
      createdBy,
    })
    .returning();

  await logWorkspaceActivity({
    project: "trimmeado",
    person: createdBy,
    action: "cargo_lead",
    entityType: "lead",
    entityId: lead.id,
    entityLabel: clientName,
    severity: "info",
    metadata: {
      clientId: client.id,
      source,
      assignedTo: "Ramiro",
      estimatedKg: normalizeKg(input.estimatedKg),
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return { client, lead };
}

export async function createTrimmeadoBooking(input: TrimmeadoBookingInput) {
  const clientName = input.clientName.trim();
  const createdBy = input.createdBy?.trim() || "Ramiro";

  const [booking] = await db
    .insert(workspaceTrimmeadoBookings)
    .values({
      clientId: input.clientId,
      leadId: input.leadId || null,
      clientName,
      status: "reservado",
      workDate: input.workDate,
      startTime: normalizeOptionalText(input.startTime),
      endTime: normalizeOptionalText(input.endTime),
      estimatedKg: normalizeKg(input.estimatedKg),
      notes: normalizeOptionalText(input.notes),
      createdBy,
    })
    .returning();

  if (input.leadId) {
    await db
      .update(workspaceTrimmeadoLeads)
      .set({
        status: "avanzado",
        updatedAt: new Date(),
      })
      .where(eq(workspaceTrimmeadoLeads.id, input.leadId));
  }

  await logWorkspaceActivity({
    project: "trimmeado",
    person: createdBy,
    action: "reservo_fecha",
    entityType: "booking",
    entityId: booking.id,
    entityLabel: `${clientName} · ${input.workDate}`,
    severity: "warning",
    metadata: {
      clientId: input.clientId,
      leadId: input.leadId || null,
      workDate: input.workDate,
      startTime: normalizeOptionalText(input.startTime),
      endTime: normalizeOptionalText(input.endTime),
      estimatedKg: normalizeKg(input.estimatedKg),
      status: "reservado",
    },
  });

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return booking;
}

export async function updateTrimmeadoBookingStatus(
  bookingId: string,
  status: "reservado" | "confirmado" | "cancelado" | "finalizado",
  person = "Ramiro"
) {
  const [booking] = await db
    .update(workspaceTrimmeadoBookings)
    .set({
      status,
      updatedAt: new Date(),
    })
    .where(eq(workspaceTrimmeadoBookings.id, bookingId))
    .returning();

  if (booking) {
    const actionByStatus = {
      reservado: "reservo_fecha",
      confirmado: "confirmo_reserva",
      cancelado: "cancelo_reserva",
      finalizado: "finalizo_reserva",
    } as const;

    const severityByStatus = {
      reservado: "warning",
      confirmado: "success",
      cancelado: "critical",
      finalizado: "success",
    } as const;

    await logWorkspaceActivity({
      project: "trimmeado",
      person,
      action: actionByStatus[status],
      entityType: "booking",
      entityId: booking.id,
      entityLabel: `${booking.clientName} · ${booking.workDate}`,
      severity: severityByStatus[status],
      metadata: {
        clientId: booking.clientId,
        leadId: booking.leadId,
        workDate: booking.workDate,
        startTime: booking.startTime,
        endTime: booking.endTime,
        estimatedKg: booking.estimatedKg,
        status,
      },
    });
  }

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return booking;
}

export async function cancelTrimmeadoBooking(bookingId: string, person = "Ramiro") {
  return updateTrimmeadoBookingStatus(bookingId, "cancelado", person);
}

export async function updateTrimmeadoLeadStatus(
  leadId: string,
  status: "nuevo" | "contactado" | "avanzado" | "perdido",
  person = "Ramiro"
) {
  const [lead] = await db
    .update(workspaceTrimmeadoLeads)
    .set({
      status,
      updatedAt: new Date(),
    })
    .where(eq(workspaceTrimmeadoLeads.id, leadId))
    .returning();

  if (lead) {
    const actionByStatus = {
      nuevo: "reabrio_lead",
      contactado: "contacto_lead",
      avanzado: "avanzo_lead",
      perdido: "perdio_lead",
    } as const;

    const severityByStatus = {
      nuevo: "info",
      contactado: "info",
      avanzado: "success",
      perdido: "warning",
    } as const;

    await logWorkspaceActivity({
      project: "trimmeado",
      person,
      action: actionByStatus[status],
      entityType: "lead",
      entityId: lead.id,
      entityLabel: lead.clientName,
      severity: severityByStatus[status],
      metadata: {
        clientId: lead.clientId,
        status,
        assignedTo: lead.assignedTo,
        contactSource: lead.contactSource,
      },
    });
  }

  revalidatePath("/workspace");
  revalidatePath("/workspace/trimmeado");

  return lead;
}
