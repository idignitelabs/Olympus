import { Task, Meeting, Project, Comment } from "./database";

// Extended types with relations
export interface TaskWithRelations extends Task {
  project?: Project | null;
  meeting?: Meeting | null;
  comments?: Comment[];
  assignee?: UserProfile | null;
}

export interface MeetingWithRelations extends Meeting {
  project?: Project | null;
  tasks?: Task[];
  creator?: UserProfile | null;
}

export interface ProjectWithRelations extends Project {
  meetings?: Meeting[];
  tasks?: Task[];
  creator?: UserProfile | null;
}

// User profile (from Supabase Auth)
export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
}

// Kanban board
export interface KanbanColumn {
  id: string;
  title: string;
  tasks: Task[];
}

// Dashboard stats
export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  totalMeetings: number;
  totalProjects: number;
}

// AI Extraction types
export interface ExtractedTask {
  title: string;
  description: string;
  assignee: string;
  due_date: string | null;
  priority: "high" | "medium" | "low";
  type: "explicit" | "implicit";
  source_quote: string;
}

export interface ExtractedDecision {
  decision: string;
  context: string;
  impact: "high" | "medium" | "low";
}

export interface AIExtractionResult {
  tasks: ExtractedTask[];
  decisions: ExtractedDecision[];
  next_steps: string[];
}

// Meeting upload form
export interface MeetingFormData {
  title: string;
  date: string;
  projectId: string | null;
  audioFile: File;
}

// Meeting status
export type MeetingStatus = "uploading" | "transcribing" | "done" | "error";

export function getMeetingStatus(meeting: Meeting): MeetingStatus {
  if (meeting.transcription) return "done";
  if (meeting.audio_url) return "transcribing";
  return "error";
}
