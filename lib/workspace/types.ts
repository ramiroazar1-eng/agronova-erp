import type {
  TRIMMEADO_CONTACT_SOURCES,
  TRIMMEADO_LEAD_STATUSES,
  WORKSPACE_PEOPLE,
  WORKSPACE_TASK_PRIORITIES,
  WORKSPACE_TASK_STATUSES,
} from "@/lib/workspace/constants";

export type WorkspacePerson = (typeof WORKSPACE_PEOPLE)[number];
export type WorkspaceTaskStatus = (typeof WORKSPACE_TASK_STATUSES)[number];
export type WorkspaceTaskPriority = (typeof WORKSPACE_TASK_PRIORITIES)[number];
export type TrimmeadoLeadStatus = (typeof TRIMMEADO_LEAD_STATUSES)[number];
export type TrimmeadoContactSource = (typeof TRIMMEADO_CONTACT_SOURCES)[number];

export type WorkspaceTaskInput = {
  title: string;
  description?: string;
  assignedTo: WorkspacePerson;
  status?: WorkspaceTaskStatus;
  taskDate: string;
  priority?: WorkspaceTaskPriority;
};

export type WorkspaceHoursInput = {
  person: WorkspacePerson;
  workDate: string;
  hours: number;
  notes?: string;
};

export type TrimmeadoClientLeadInput = {
  clientName: string;
  phone?: string;
  instagramHandle?: string;
  source?: TrimmeadoContactSource;
  message?: string;
  estimatedKg?: number;
  preferredDates?: string;
  notes?: string;
  createdBy?: string;
};

export type TrimmeadoBookingInput = {
  clientId: string;
  leadId?: string;
  clientName: string;
  workDate: string;
  startTime?: string;
  endTime?: string;
  estimatedKg?: number;
  notes?: string;
  createdBy?: string;
};
