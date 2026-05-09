CREATE TABLE IF NOT EXISTS "workspace_trimmeado_clients" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "phone" text,
  "instagram_handle" text,
  "source" text DEFAULT 'instagram' NOT NULL,
  "notes" text,
  "created_by" text DEFAULT 'Juan' NOT NULL,
  "owner" text DEFAULT 'Ramiro' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "workspace_trimmeado_leads"
  ADD COLUMN IF NOT EXISTS "client_id" uuid;

ALTER TABLE "workspace_trimmeado_leads"
  ADD COLUMN IF NOT EXISTS "message" text;

ALTER TABLE "workspace_trimmeado_leads"
  ADD COLUMN IF NOT EXISTS "preferred_dates" text;

ALTER TABLE "workspace_trimmeado_leads"
  ADD COLUMN IF NOT EXISTS "created_by" text DEFAULT 'Juan' NOT NULL;

ALTER TABLE "workspace_trimmeado_leads"
  ALTER COLUMN "status" SET DEFAULT 'nuevo';

CREATE TABLE IF NOT EXISTS "workspace_trimmeado_bookings" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "client_id" uuid NOT NULL,
  "lead_id" uuid,
  "client_name" text NOT NULL,
  "status" text DEFAULT 'reservado' NOT NULL,
  "work_date" date NOT NULL,
  "start_time" text,
  "end_time" text,
  "estimated_kg" numeric(8, 2),
  "notes" text,
  "created_by" text DEFAULT 'Ramiro' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
