import {
  boolean,
  date,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const workspaceAgronovaTasks = pgTable("workspace_agronova_tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  assignedTo: text("assigned_to").notNull(),
  status: text("status").notNull().default("pendiente"),
  taskDate: date("task_date").notNull(),
  priority: text("priority").notNull().default("media"),
  isArchived: boolean("is_archived").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceAgronovaHours = pgTable("workspace_agronova_hours", {
  id: uuid("id").defaultRandom().primaryKey(),
  person: text("person").notNull(),
  workDate: date("work_date").notNull(),
  hours: numeric("hours", { precision: 5, scale: 2 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceAgronovaActivity = pgTable("workspace_agronova_activity", {
  id: uuid("id").defaultRandom().primaryKey(),
  person: text("person").notNull(),
  action: text("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: uuid("entity_id"),
  entityLabel: text("entity_label"),
  severity: text("severity").notNull().default("info"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceTrimmeadoTasks = pgTable("workspace_trimmeado_tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  assignedTo: text("assigned_to").notNull(),
  status: text("status").notNull().default("pendiente"),
  taskDate: date("task_date").notNull(),
  priority: text("priority").notNull().default("media"),
  isArchived: boolean("is_archived").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceTrimmeadoHours = pgTable("workspace_trimmeado_hours", {
  id: uuid("id").defaultRandom().primaryKey(),
  person: text("person").notNull(),
  workDate: date("work_date").notNull(),
  hours: numeric("hours", { precision: 5, scale: 2 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceTrimmeadoActivity = pgTable("workspace_trimmeado_activity", {
  id: uuid("id").defaultRandom().primaryKey(),
  person: text("person").notNull(),
  action: text("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: uuid("entity_id"),
  entityLabel: text("entity_label"),
  severity: text("severity").notNull().default("info"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceTrimmeadoClients = pgTable("workspace_trimmeado_clients", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  phone: text("phone"),
  instagramHandle: text("instagram_handle"),
  source: text("source").notNull().default("instagram"),
  notes: text("notes"),
  createdBy: text("created_by").notNull().default("Juan"),
  owner: text("owner").notNull().default("Ramiro"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceTrimmeadoLeads = pgTable("workspace_trimmeado_leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  clientId: uuid("client_id"),
  clientName: text("client_name").notNull(),
  contactSource: text("contact_source").notNull().default("instagram"),
  contactHandle: text("contact_handle"),
  phone: text("phone"),
  status: text("status").notNull().default("nuevo"),
  message: text("message"),
  estimatedKg: numeric("estimated_kg", { precision: 8, scale: 2 }),
  preferredDates: text("preferred_dates"),
  expectedDate: date("expected_date"),
  notes: text("notes"),
  assignedTo: text("assigned_to").notNull().default("Ramiro"),
  createdBy: text("created_by").notNull().default("Juan"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaceTrimmeadoBookings = pgTable("workspace_trimmeado_bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  clientId: uuid("client_id").notNull(),
  leadId: uuid("lead_id"),
  clientName: text("client_name").notNull(),
  status: text("status").notNull().default("reservado"),
  workDate: date("work_date").notNull(),
  startTime: text("start_time"),
  endTime: text("end_time"),
  estimatedKg: numeric("estimated_kg", { precision: 8, scale: 2 }),
  notes: text("notes"),
  createdBy: text("created_by").notNull().default("Ramiro"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const erpUsers = pgTable("erp_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("internal"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

