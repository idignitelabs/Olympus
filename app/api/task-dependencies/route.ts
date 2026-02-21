import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createTaskDependencySchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { TaskDependency } from "@/types/database";

export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<TaskDependency[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const taskIds = request.nextUrl.searchParams.get("task_ids");

    let query = supabase.from("task_dependencies").select("*");

    if (taskIds) {
      const ids = taskIds.split(",");
      query = query.or(
        `predecessor_id.in.(${ids.join(",")}),successor_id.in.(${ids.join(",")})`
      );
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("[GET /api/task-dependencies]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar dependencias" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<TaskDependency>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createTaskDependencySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const { predecessor_id, successor_id, type } = parsed.data;

    if (predecessor_id === successor_id) {
      return NextResponse.json(
        { success: false, error: "Uma tarefa nao pode depender de si mesma" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Check for circular dependencies using BFS
    const { data: allDeps } = await supabase
      .from("task_dependencies")
      .select("predecessor_id, successor_id");

    if (allDeps) {
      // Build adjacency list: successor -> predecessors it depends on
      const graph = new Map<string, string[]>();
      for (const dep of allDeps) {
        const successors = graph.get(dep.predecessor_id) || [];
        successors.push(dep.successor_id);
        graph.set(dep.predecessor_id, successors);
      }

      // BFS from successor_id to check if we can reach predecessor_id
      // If so, adding this edge would create a cycle
      const visited = new Set<string>();
      const queue = [successor_id];
      visited.add(successor_id);

      while (queue.length > 0) {
        const current = queue.shift()!;
        if (current === predecessor_id) {
          return NextResponse.json(
            { success: false, error: "Dependencia circular detectada" },
            { status: 400 }
          );
        }
        const neighbors = graph.get(current) || [];
        for (const neighbor of neighbors) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push(neighbor);
          }
        }
      }
    }

    const { data, error } = await supabase
      .from("task_dependencies")
      .insert({ predecessor_id, successor_id, type })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { success: false, error: "Esta dependencia ja existe" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/task-dependencies]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar dependencia" },
      { status: 500 }
    );
  }
}
