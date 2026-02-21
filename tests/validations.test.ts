import { describe, it, expect } from "vitest";
import {
  createProjectSchema,
  updateTaskSchema,
  createContactSchema,
  createSubtaskSchema,
  updateSubtaskSchema,
  createTeamMemberSchema,
  createCommentSchema,
  bulkCreateTasksSchema,
  createCalendarEventSchema,
} from "@/lib/validations";

describe("createProjectSchema", () => {
  it("accepts valid project", () => {
    const result = createProjectSchema.safeParse({ name: "Projeto Teste" });
    expect(result.success).toBe(true);
  });

  it("rejects empty name", () => {
    const result = createProjectSchema.safeParse({ name: "" });
    expect(result.success).toBe(false);
  });

  it("rejects name over 200 chars", () => {
    const result = createProjectSchema.safeParse({ name: "a".repeat(201) });
    expect(result.success).toBe(false);
  });

  it("accepts optional description", () => {
    const result = createProjectSchema.safeParse({
      name: "Projeto",
      description: "Descricao do projeto",
    });
    expect(result.success).toBe(true);
  });
});

describe("updateTaskSchema", () => {
  it("accepts valid status update", () => {
    const result = updateTaskSchema.safeParse({ status: "in-progress" });
    expect(result.success).toBe(true);
  });

  it("rejects invalid status", () => {
    const result = updateTaskSchema.safeParse({ status: "invalid" });
    expect(result.success).toBe(false);
  });

  it("accepts valid priority", () => {
    const result = updateTaskSchema.safeParse({ priority: "high" });
    expect(result.success).toBe(true);
  });

  it("accepts nullable assignee_id", () => {
    const result = updateTaskSchema.safeParse({ assignee_id: null });
    expect(result.success).toBe(true);
  });

  it("rejects invalid UUID for assignee_id", () => {
    const result = updateTaskSchema.safeParse({ assignee_id: "not-uuid" });
    expect(result.success).toBe(false);
  });

  it("accepts valid UUID for assignee_id", () => {
    const result = updateTaskSchema.safeParse({
      assignee_id: "550e8400-e29b-41d4-a716-446655440000",
    });
    expect(result.success).toBe(true);
  });
});

describe("createContactSchema", () => {
  it("accepts minimal contact", () => {
    const result = createContactSchema.safeParse({ name: "Joao" });
    expect(result.success).toBe(true);
  });

  it("rejects empty name", () => {
    const result = createContactSchema.safeParse({ name: "" });
    expect(result.success).toBe(false);
  });

  it("validates email format", () => {
    const result = createContactSchema.safeParse({
      name: "Joao",
      email: "invalid-email",
    });
    expect(result.success).toBe(false);
  });

  it("accepts valid origin", () => {
    const result = createContactSchema.safeParse({
      name: "Joao",
      origin: "whatsapp",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid origin", () => {
    const result = createContactSchema.safeParse({
      name: "Joao",
      origin: "invalid",
    });
    expect(result.success).toBe(false);
  });

  it("accepts tags array", () => {
    const result = createContactSchema.safeParse({
      name: "Joao",
      tags: ["vip", "saude"],
    });
    expect(result.success).toBe(true);
  });
});

describe("createSubtaskSchema", () => {
  it("accepts valid subtask", () => {
    const result = createSubtaskSchema.safeParse({ title: "Fazer algo" });
    expect(result.success).toBe(true);
  });

  it("rejects empty title", () => {
    const result = createSubtaskSchema.safeParse({ title: "" });
    expect(result.success).toBe(false);
  });

  it("rejects title over 300 chars", () => {
    const result = createSubtaskSchema.safeParse({ title: "a".repeat(301) });
    expect(result.success).toBe(false);
  });

  it("accepts optional position", () => {
    const result = createSubtaskSchema.safeParse({ title: "Item", position: 5 });
    expect(result.success).toBe(true);
  });
});

describe("updateSubtaskSchema", () => {
  it("accepts completed toggle", () => {
    const result = updateSubtaskSchema.safeParse({ completed: true });
    expect(result.success).toBe(true);
  });

  it("accepts title update", () => {
    const result = updateSubtaskSchema.safeParse({ title: "Novo titulo" });
    expect(result.success).toBe(true);
  });

  it("accepts position update", () => {
    const result = updateSubtaskSchema.safeParse({ position: 3 });
    expect(result.success).toBe(true);
  });
});

describe("createTeamMemberSchema", () => {
  it("accepts valid member", () => {
    const result = createTeamMemberSchema.safeParse({
      name: "Diego",
      email: "diego@ignite.com",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = createTeamMemberSchema.safeParse({
      name: "Diego",
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("accepts optional whatsapp", () => {
    const result = createTeamMemberSchema.safeParse({
      name: "Diego",
      email: "diego@ignite.com",
      whatsapp_number: "+5511999999999",
    });
    expect(result.success).toBe(true);
  });
});

describe("createCommentSchema", () => {
  it("accepts valid comment", () => {
    const result = createCommentSchema.safeParse({ content: "Bom trabalho!" });
    expect(result.success).toBe(true);
  });

  it("rejects empty content", () => {
    const result = createCommentSchema.safeParse({ content: "" });
    expect(result.success).toBe(false);
  });
});

describe("bulkCreateTasksSchema", () => {
  it("accepts valid bulk tasks", () => {
    const result = bulkCreateTasksSchema.safeParse({
      meetingId: null,
      tasks: [{ title: "Tarefa 1" }, { title: "Tarefa 2" }],
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty tasks array", () => {
    const result = bulkCreateTasksSchema.safeParse({
      meetingId: null,
      tasks: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects task without title", () => {
    const result = bulkCreateTasksSchema.safeParse({
      meetingId: null,
      tasks: [{ title: "" }],
    });
    expect(result.success).toBe(false);
  });
});

describe("createCalendarEventSchema", () => {
  it("accepts valid event", () => {
    const result = createCalendarEventSchema.safeParse({
      title: "Reuniao",
      start_at: "2026-03-01T10:00:00Z",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid date", () => {
    const result = createCalendarEventSchema.safeParse({
      title: "Reuniao",
      start_at: "not-a-date",
    });
    expect(result.success).toBe(false);
  });

  it("accepts event type", () => {
    const result = createCalendarEventSchema.safeParse({
      title: "Launch",
      start_at: "2026-03-01T10:00:00Z",
      type: "launch",
    });
    expect(result.success).toBe(true);
  });
});
