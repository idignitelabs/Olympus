import { z } from "zod";
import { MAX_BULK_TASKS } from "@/lib/constants";

// Reusable date validator
const dateString = z.string().refine(
  (val) => !isNaN(new Date(val).getTime()),
  { message: "Data invalida" }
);

// Projects
export const createProjectSchema = z.object({
  name: z.string().min(1, "Nome do projeto obrigatorio").max(200),
  description: z.string().max(1000).optional(),
});

// Project update
export const updateProjectSchema = z.object({
  name: z.string().min(1, "Nome do projeto obrigatorio").max(200).optional(),
  description: z.string().max(1000).nullable().optional(),
  status: z.enum(["active", "archived"]).optional(),
});

// Comment create
export const createCommentSchema = z.object({
  content: z.string().min(1, "Conteudo obrigatorio").max(5000),
});

// Meetings from text
export const createMeetingFromTextSchema = z.object({
  title: z.string().min(1, "Titulo obrigatorio").max(300),
  date: dateString,
  projectId: z.string().uuid().nullable().optional(),
  transcription: z.string().min(1, "Transcricao obrigatoria"),
});

// Extract tasks
export const extractTasksSchema = z.object({
  meetingId: z.string().uuid("ID da reuniao invalido"),
});

// Task update
export const updateTaskSchema = z.object({
  status: z.enum(["todo", "in-progress", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  title: z.string().min(1).max(300).optional(),
  description: z.string().max(5000).nullable().optional(),
  assignee_id: z.string().uuid().nullable().optional(),
  due_date: z.string().nullable().optional(),
  start_date: z.string().nullable().optional(),
  is_milestone: z.boolean().optional(),
  approved: z.boolean().optional(),
});

// Bulk create tasks
export const bulkCreateTasksSchema = z.object({
  meetingId: z.string().uuid().nullable(),
  tasks: z
    .array(
      z.object({
        title: z.string().min(1, "Titulo obrigatorio").max(300),
        description: z.string().max(5000).optional().default(""),
        priority: z.enum(["low", "medium", "high"]).optional().default("medium"),
        assignee_id: z.string().uuid().nullable().optional(),
        due_date: z.string().nullable().optional(),
        start_date: z.string().nullable().optional(),
        is_milestone: z.boolean().optional().default(false),
        project_id: z.string().uuid().nullable().optional(),
        meeting_id: z.string().uuid().nullable().optional(),
      })
    )
    .min(1, "Pelo menos uma tarefa obrigatoria")
    .max(MAX_BULK_TASKS, `Maximo de ${MAX_BULK_TASKS} tarefas por vez`),
});

// Calendar events
export const createCalendarEventSchema = z.object({
  title: z.string().min(1, "Titulo obrigatorio").max(255),
  description: z.string().max(5000).optional(),
  start_at: z.string().refine(
    (val) => !isNaN(new Date(val).getTime()),
    { message: "Data de inicio invalida" }
  ),
  end_at: z.string().refine(
    (val) => !isNaN(new Date(val).getTime()),
    { message: "Data de fim invalida" }
  ).optional().nullable(),
  type: z.enum(["meeting", "task_due", "launch", "event"]).default("event"),
  color: z.string().max(20).optional().nullable(),
  project_id: z.string().uuid().optional().nullable(),
});

export const updateCalendarEventSchema = z.object({
  title: z.string().min(1, "Titulo obrigatorio").max(255).optional(),
  description: z.string().max(5000).nullable().optional(),
  start_at: z.string().refine(
    (val) => !isNaN(new Date(val).getTime()),
    { message: "Data de inicio invalida" }
  ).optional(),
  end_at: z.string().refine(
    (val) => !isNaN(new Date(val).getTime()),
    { message: "Data de fim invalida" }
  ).optional().nullable(),
  type: z.enum(["meeting", "task_due", "launch", "event"]).optional(),
  color: z.string().max(20).nullable().optional(),
  project_id: z.string().uuid().nullable().optional(),
});

// Team members
export const createTeamMemberSchema = z.object({
  name: z.string().min(1, "Nome obrigatorio").max(255),
  email: z.string().email("Email invalido").max(255),
  role: z.enum(["admin", "member"]).default("member"),
  whatsapp_number: z.string().max(20).optional().nullable(),
});

export const updateTeamMemberSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  email: z.string().email().max(255).optional(),
  role: z.enum(["admin", "member"]).optional(),
  whatsapp_number: z.string().max(20).nullable().optional(),
  is_active: z.boolean().optional(),
  avatar_url: z.string().url().nullable().optional(),
});

// Subtasks
export const createSubtaskSchema = z.object({
  title: z.string().min(1, "Titulo obrigatorio").max(300),
  position: z.number().int().min(0).optional().default(0),
});

export const updateSubtaskSchema = z.object({
  title: z.string().min(1).max(300).optional(),
  completed: z.boolean().optional(),
  position: z.number().int().min(0).optional(),
});

// WhatsApp
export const sendWhatsAppSchema = z.object({
  phone: z.string().min(10, "Numero de telefone invalido").max(20),
  message: z.string().min(1, "Mensagem obrigatoria").max(4096),
});

// CRM - Contacts
const contactOrigins = ["manual", "whatsapp", "instagram", "indicacao", "evento", "site", "outro"] as const;
const interactionTypes = ["email", "phone", "whatsapp", "instagram", "meeting", "note"] as const;

export const createContactSchema = z.object({
  name: z.string().min(1, "Nome obrigatorio").max(255),
  email: z.string().email("Email invalido").max(255).optional().nullable(),
  phone: z.string().max(20).optional().nullable(),
  instagram: z.string().max(100).optional().nullable(),
  origin: z.enum(contactOrigins).default("manual"),
  tags: z.array(z.string().max(50)).optional().default([]),
  notes: z.string().max(5000).optional().nullable(),
  stage_id: z.string().uuid().optional().nullable(),
});

export const updateContactSchema = z.object({
  name: z.string().min(1, "Nome obrigatorio").max(255).optional(),
  email: z.string().email("Email invalido").max(255).nullable().optional(),
  phone: z.string().max(20).nullable().optional(),
  instagram: z.string().max(100).nullable().optional(),
  origin: z.enum(contactOrigins).optional(),
  tags: z.array(z.string().max(50)).optional(),
  notes: z.string().max(5000).nullable().optional(),
  stage_id: z.string().uuid().nullable().optional(),
});

export const importContactRowSchema = z.object({
  name: z.string().min(1, "Nome obrigatorio").max(255),
  email: z.string().email("Email invalido").max(255).optional().nullable(),
  phone: z.string().max(20).optional().nullable(),
  instagram: z.string().max(100).optional().nullable(),
  origin: z.enum(contactOrigins).optional().default("manual"),
  tags: z.string().optional().default(""),
  notes: z.string().max(5000).optional().nullable(),
});

// CRM - Interactions
export const createInteractionSchema = z.object({
  contact_id: z.string().uuid("ID do contato invalido"),
  type: z.enum(interactionTypes).default("note"),
  content: z.string().min(1, "Conteudo obrigatorio").max(5000),
});

// CRM - Pipeline Stages
export const createPipelineStageSchema = z.object({
  pipeline_id: z.string().uuid("ID do pipeline invalido"),
  name: z.string().min(1, "Nome obrigatorio").max(255),
  color: z.string().max(20).optional().default("#6b7280"),
  position: z.number().int().min(0).optional().default(0),
});

export const updatePipelineStageSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  color: z.string().max(20).optional(),
  position: z.number().int().min(0).optional(),
});

// Meetings - Drive scan
export const scanDriveSchema = z.object({
  sinceDate: z.string().refine(
    (val) => !isNaN(new Date(val).getTime()),
    { message: "Data invalida" }
  ).optional(),
});

// Meetings - Process single meeting
export const processMeetingSchema = z.object({
  meetingId: z.string().uuid("ID da reuniao invalido"),
});

// Gantt - Task Dependencies
const dependencyTypes = ["e2s", "e2e", "s2s", "s2e"] as const;

export const createTaskDependencySchema = z.object({
  predecessor_id: z.string().uuid("ID do predecessor invalido"),
  successor_id: z.string().uuid("ID do successor invalido"),
  type: z.enum(dependencyTypes).default("e2s"),
});

export const updateTaskDependencySchema = z.object({
  type: z.enum(dependencyTypes),
});

// Gantt - Update task dates (drag/resize)
export const ganttUpdateTaskDatesSchema = z.object({
  start_date: z.string().nullable().optional(),
  due_date: z.string().nullable().optional(),
  is_milestone: z.boolean().optional(),
});

// ============================================================
// Olympus - Businesses
// ============================================================

export const createBusinessSchema = z.object({
  name: z.string().min(1, "Nome do negocio obrigatorio").max(255),
  slug: z.string().min(1, "Slug obrigatorio").max(100).regex(/^[a-z0-9-]+$/, "Slug deve conter apenas letras minusculas, numeros e hifens"),
  description: z.string().max(1000).optional().nullable(),
  color: z.string().max(20).optional().default("#6b7280"),
  logo_url: z.string().url().optional().nullable(),
});

export const updateBusinessSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/, "Slug deve conter apenas letras minusculas, numeros e hifens").optional(),
  description: z.string().max(1000).nullable().optional(),
  color: z.string().max(20).optional(),
  logo_url: z.string().url().nullable().optional(),
  is_active: z.boolean().optional(),
});

const businessMemberRoles = ["owner", "admin", "member"] as const;

export const addBusinessMemberSchema = z.object({
  user_id: z.string().uuid().optional().nullable(),
  team_member_id: z.string().uuid().optional().nullable(),
  role: z.enum(businessMemberRoles).default("member"),
});
