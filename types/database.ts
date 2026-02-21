export type MemberRole = "admin" | "member";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  avatar_url: string | null;
  whatsapp_number: string | null;
  is_active: boolean;
  auth_user_id: string | null;
  created_at: string;
  updated_at: string;
}

export type ProjectStatus = "active" | "archived";
export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Project {
  id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  business_id: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export type RecordingSource = "upload" | "google_drive" | "text";
export type ProcessingStatus = "pending" | "downloading" | "transcribing" | "extracting" | "ready_for_review" | "completed" | "error";

export interface Meeting {
  id: string;
  project_id: string | null;
  title: string;
  date: string;
  duration: number | null;
  audio_url: string | null;
  transcription: string | null;
  business_id: string | null;
  created_by: string | null;
  created_at: string;
  processed: boolean;
  google_drive_file_id: string | null;
  recording_source: RecordingSource;
  processing_status: ProcessingStatus;
  processing_error: string | null;
  summary: string | null;
}

export interface Task {
  id: string;
  project_id: string | null;
  meeting_id: string | null;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  assignee_id: string | null;
  due_date: string | null;
  start_date: string | null;
  is_milestone: boolean;
  business_id: string | null;
  created_at: string;
  updated_at: string;
  approved: boolean;
}

export interface Comment {
  id: string;
  task_id: string;
  author_id: string | null;
  content: string;
  created_at: string;
}

export interface Subtask {
  id: string;
  task_id: string;
  title: string;
  completed: boolean;
  position: number;
  created_at: string;
}

export type SubtaskInsert = Omit<Subtask, "id" | "created_at">;
export type SubtaskUpdate = Partial<Omit<Subtask, "id" | "created_at" | "task_id">>;

export interface AIExtraction {
  id: string;
  meeting_id: string;
  raw_output: Record<string, unknown> | null;
  tasks_suggested: SuggestedTask[] | null;
  created_at: string;
}

export interface SuggestedTask {
  title: string;
  description: string;
  priority: TaskPriority;
  assignee_name: string | null;
  due_date: string | null;
}

// Calendar
export type CalendarEventType = "meeting" | "task_due" | "launch" | "event";

export interface CalendarEvent {
  id: string;
  title: string;
  description: string | null;
  start_at: string;
  end_at: string | null;
  type: CalendarEventType;
  color: string | null;
  project_id: string | null;
  meeting_id: string | null;
  task_id: string | null;
  google_event_id: string | null;
  /** Source of the event: 'google' for Google Calendar events not stored locally */
  source?: "google" | "local";
  business_id: string | null;
  created_by: string | null;
  created_at: string;
}

// Insert types (omit auto-generated fields)
export type ProjectInsert = Omit<Project, "id" | "created_at" | "updated_at">;
export type MeetingInsert = Omit<Meeting, "id" | "created_at">;
export type TaskInsert = Omit<Task, "id" | "created_at" | "updated_at">;
export type CommentInsert = Omit<Comment, "id" | "created_at">;
export type CalendarEventInsert = Omit<CalendarEvent, "id" | "created_at">;

// Update types (all fields optional)
export type ProjectUpdate = Partial<Omit<Project, "id" | "created_at">>;
export type MeetingUpdate = Partial<Omit<Meeting, "id" | "created_at">>;
export type TaskUpdate = Partial<Omit<Task, "id" | "created_at">>;
export type CalendarEventUpdate = Partial<Omit<CalendarEvent, "id" | "created_at">>;
export type TeamMemberInsert = Omit<TeamMember, "id" | "created_at" | "updated_at">;
export type TeamMemberUpdate = Partial<Omit<TeamMember, "id" | "created_at">>;

// CRM
export type ContactOrigin = "manual" | "whatsapp" | "instagram" | "indicacao" | "evento" | "site" | "outro";
export type InteractionType = "email" | "phone" | "whatsapp" | "instagram" | "meeting" | "note";

export interface Pipeline {
  id: string;
  name: string;
  description: string | null;
  business_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface PipelineStage {
  id: string;
  pipeline_id: string;
  name: string;
  color: string | null;
  position: number;
  created_at: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  instagram: string | null;
  origin: ContactOrigin;
  tags: string[];
  notes: string | null;
  stage_id: string | null;
  business_id: string | null;
  created_at: string;
  updated_at: string;
  // joined fields
  pipeline_stage?: PipelineStage;
}

export interface Interaction {
  id: string;
  contact_id: string;
  type: InteractionType;
  content: string;
  created_at: string;
}

export type PipelineInsert = Omit<Pipeline, "id" | "created_at" | "updated_at">;
export type PipelineUpdate = Partial<Omit<Pipeline, "id" | "created_at">>;
export type PipelineStageInsert = Omit<PipelineStage, "id" | "created_at">;
export type PipelineStageUpdate = Partial<Omit<PipelineStage, "id" | "created_at">>;
export type ContactInsert = Omit<Contact, "id" | "created_at" | "updated_at" | "pipeline_stage">;
export type ContactUpdate = Partial<Omit<Contact, "id" | "created_at" | "pipeline_stage">>;
export type InteractionInsert = Omit<Interaction, "id" | "created_at">;

// Gantt / Task Dependencies
export type DependencyType = "e2s" | "e2e" | "s2s" | "s2e";

export interface TaskDependency {
  id: string;
  predecessor_id: string;
  successor_id: string;
  type: DependencyType;
  created_at: string;
}

export type TaskDependencyInsert = Omit<TaskDependency, "id" | "created_at">;

// ============================================================
// OLYMPUS - Multi-Business Types
// ============================================================

export type BusinessMemberRole = "owner" | "admin" | "member";

export interface Business {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  logo_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BusinessMember {
  id: string;
  business_id: string;
  user_id: string | null;
  team_member_id: string | null;
  role: BusinessMemberRole;
  created_at: string;
  // joined fields
  business?: Business;
  team_member?: TeamMember;
}

export interface ProjectBusiness {
  id: string;
  project_id: string;
  business_id: string;
  created_at: string;
  // joined fields
  business?: Business;
  project?: Project;
}

export interface MeetingBusiness {
  id: string;
  meeting_id: string;
  business_id: string;
  created_at: string;
  // joined fields
  business?: Business;
  meeting?: Meeting;
}

export type BusinessInsert = Omit<Business, "id" | "created_at" | "updated_at">;
export type BusinessUpdate = Partial<Omit<Business, "id" | "created_at">>;
export type BusinessMemberInsert = Omit<BusinessMember, "id" | "created_at" | "business" | "team_member">;
