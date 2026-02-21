"use client";

import { useState, useEffect, useCallback } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, ListChecks, Loader2 } from "lucide-react";
import type { Subtask } from "@/types/database";

interface SubtaskChecklistProps {
  taskId: string;
  disabled?: boolean;
}

export function SubtaskChecklist({ taskId, disabled = false }: SubtaskChecklistProps) {
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [adding, setAdding] = useState(false);

  const fetchSubtasks = useCallback(async () => {
    try {
      const res = await fetch(`/api/tasks/${taskId}/subtasks`);
      const data = await res.json();
      if (data.success) {
        setSubtasks(data.data);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    fetchSubtasks();
  }, [fetchSubtasks]);

  const addSubtask = async () => {
    if (!newTitle.trim() || adding) return;
    setAdding(true);
    try {
      const res = await fetch(`/api/tasks/${taskId}/subtasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setSubtasks((prev) => [...prev, data.data]);
        setNewTitle("");
      }
    } catch {
      // ignore
    } finally {
      setAdding(false);
    }
  };

  const toggleSubtask = async (subtask: Subtask) => {
    const newCompleted = !subtask.completed;
    setSubtasks((prev) =>
      prev.map((s) => (s.id === subtask.id ? { ...s, completed: newCompleted } : s))
    );
    try {
      await fetch(`/api/tasks/${taskId}/subtasks`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subtaskId: subtask.id, completed: newCompleted }),
      });
    } catch {
      setSubtasks((prev) =>
        prev.map((s) => (s.id === subtask.id ? { ...s, completed: subtask.completed } : s))
      );
    }
  };

  const deleteSubtask = async (subtaskId: string) => {
    setSubtasks((prev) => prev.filter((s) => s.id !== subtaskId));
    try {
      await fetch(`/api/tasks/${taskId}/subtasks?subtaskId=${subtaskId}`, {
        method: "DELETE",
      });
    } catch {
      fetchSubtasks();
    }
  };

  const completedCount = subtasks.filter((s) => s.completed).length;
  const totalCount = subtasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div>
      <Label className="flex items-center gap-2 mb-3">
        <ListChecks className="h-4 w-4" />
        Subtarefas
        {totalCount > 0 && (
          <Badge variant="secondary">
            {completedCount}/{totalCount}
          </Badge>
        )}
      </Label>

      {totalCount > 0 && (
        <div className="mb-3 h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="space-y-1">
          {subtasks.map((subtask) => (
            <div
              key={subtask.id}
              className="group flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted/50"
            >
              <Checkbox
                checked={subtask.completed}
                onCheckedChange={() => toggleSubtask(subtask)}
                disabled={disabled}
              />
              <span
                className={`flex-1 text-sm ${
                  subtask.completed ? "text-muted-foreground line-through" : ""
                }`}
              >
                {subtask.title}
              </span>
              {!disabled && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => deleteSubtask(subtask.id)}
                >
                  <Trash2 className="h-3 w-3 text-muted-foreground" />
                </Button>
              )}
            </div>
          ))}
        </div>
      )}

      {!disabled && (
        <div className="mt-2 flex items-center gap-2">
          <Input
            placeholder="Adicionar subtarefa..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSubtask();
              }
            }}
            className="h-8 text-sm"
            disabled={adding}
          />
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={addSubtask}
            disabled={!newTitle.trim() || adding}
          >
            {adding ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
