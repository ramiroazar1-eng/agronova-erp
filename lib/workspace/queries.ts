import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  workspaceAgronovaActivity,
  workspaceAgronovaHours,
  workspaceAgronovaTasks,
  workspaceTrimmeadoActivity,
  workspaceTrimmeadoBookings,
  workspaceTrimmeadoClients,
  workspaceTrimmeadoHours,
  workspaceTrimmeadoLeads,
  workspaceTrimmeadoTasks,
} from "@/lib/db/schema";

export async function getWorkspaceOverview() {
  const [
    agronovaPendingTasks,
    trimmeadoPendingTasks,
    agronovaWeekHours,
    trimmeadoWeekHours,
    trimmeadoActiveLeads,
    trimmeadoUpcomingBookings,
    agronovaActivity,
    trimmeadoActivity,
  ] = await Promise.all([
    db.select().from(workspaceAgronovaTasks).where(eq(workspaceAgronovaTasks.status, "pendiente")).orderBy(desc(workspaceAgronovaTasks.createdAt)).limit(6),
    db.select().from(workspaceTrimmeadoTasks).where(eq(workspaceTrimmeadoTasks.status, "pendiente")).orderBy(desc(workspaceTrimmeadoTasks.createdAt)).limit(6),
    db.select({ total: sql<string>`coalesce(sum(${workspaceAgronovaHours.hours}), 0)` }).from(workspaceAgronovaHours),
    db.select({ total: sql<string>`coalesce(sum(${workspaceTrimmeadoHours.hours}), 0)` }).from(workspaceTrimmeadoHours),
    db.select().from(workspaceTrimmeadoLeads).where(sql`${workspaceTrimmeadoLeads.status} <> 'perdido'`).orderBy(desc(workspaceTrimmeadoLeads.createdAt)).limit(8),
    db.select().from(workspaceTrimmeadoBookings).where(sql`${workspaceTrimmeadoBookings.status} <> 'cancelado'`).orderBy(desc(workspaceTrimmeadoBookings.workDate)).limit(6),
    db.select().from(workspaceAgronovaActivity).orderBy(desc(workspaceAgronovaActivity.createdAt)).limit(5),
    db.select().from(workspaceTrimmeadoActivity).orderBy(desc(workspaceTrimmeadoActivity.createdAt)).limit(5),
  ]);

  return {
    agronovaPendingTasks,
    trimmeadoPendingTasks,
    agronovaWeekHours: Number(agronovaWeekHours[0]?.total ?? 0),
    trimmeadoWeekHours: Number(trimmeadoWeekHours[0]?.total ?? 0),
    trimmeadoActiveLeads,
    trimmeadoUpcomingBookings,
    recentActivity: [
      ...agronovaActivity.map((item) => ({ ...item, project: "agronova" as const })),
      ...trimmeadoActivity.map((item) => ({ ...item, project: "trimmeado" as const })),
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8),
  };
}

export async function getAgronovaOpsWorkspace() {
  const [tasks, hours, activity] = await Promise.all([
    db.select().from(workspaceAgronovaTasks).where(eq(workspaceAgronovaTasks.isArchived, false)).orderBy(desc(workspaceAgronovaTasks.createdAt)).limit(50),
    db.select().from(workspaceAgronovaHours).orderBy(desc(workspaceAgronovaHours.workDate)).limit(50),
    db.select().from(workspaceAgronovaActivity).orderBy(desc(workspaceAgronovaActivity.createdAt)).limit(30),
  ]);

  return { tasks, hours, activity };
}

export async function getTrimmeadoWorkspace() {
  const [tasks, hours, clients, leads, bookings, activity] = await Promise.all([
    db.select().from(workspaceTrimmeadoTasks).where(eq(workspaceTrimmeadoTasks.isArchived, false)).orderBy(desc(workspaceTrimmeadoTasks.createdAt)).limit(50),
    db.select().from(workspaceTrimmeadoHours).orderBy(desc(workspaceTrimmeadoHours.workDate)).limit(50),
    db.select().from(workspaceTrimmeadoClients).orderBy(desc(workspaceTrimmeadoClients.createdAt)).limit(100),
    db.select().from(workspaceTrimmeadoLeads).orderBy(desc(workspaceTrimmeadoLeads.createdAt)).limit(100),
    db.select().from(workspaceTrimmeadoBookings).orderBy(desc(workspaceTrimmeadoBookings.workDate)).limit(100),
    db.select().from(workspaceTrimmeadoActivity).orderBy(desc(workspaceTrimmeadoActivity.createdAt)).limit(30),
  ]);

  return { tasks, hours, clients, leads, bookings, activity };
}
