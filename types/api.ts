import { SuggestedTask } from "./database";

// Generic API response
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Paginated API response
export interface PaginatedApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  pagination?: PaginationMeta;
  error?: string;
}

// Transcription API
export interface TranscribeRequest {
  meetingId: string;
}

export interface TranscribeResponse {
  transcription: string;
  duration: number;
}

// Task extraction API
export interface ExtractTasksRequest {
  meetingId: string;
  transcription: string;
}

export interface ExtractTasksResponse {
  tasks: SuggestedTask[];
  decisions: string[];
  nextSteps: string[];
  summary: string;
}

// WhatsApp API
export interface SendWhatsAppRequest {
  phone: string;
  message: string;
}

export interface SendWhatsAppResponse {
  sent: boolean;
  messageId?: string;
}
