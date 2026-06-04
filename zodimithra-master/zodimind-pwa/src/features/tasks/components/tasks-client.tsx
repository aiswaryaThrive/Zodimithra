import { useEffect, useMemo, useState } from "react"
import ProgressCard from "./progress-card"
import FilterChips, { type TaskFilter } from "./filter-chips"
import TaskList, { type TaskItem } from "./task-list"
import { useGetTasksQuery } from "@/store/astrologers/astrologers-api"
import { useSelector } from "react-redux"
import type { RootState } from "@reduxjs/toolkit/query"



export default function TasksClient() {
  const user = useSelector((state: RootState) => state.auth.user);
  const { data } = useGetTasksQuery({ customer_id: user?.id });


  const mappedTasks = useMemo<TaskItem[]>(() => {
    if (!data?.tasks) return [];
    return data.tasks.map((t) => ({
      id: String(t.id),
      title: t.title,
      description: t.description ?? "",
      status: t.status,  
      due_date: t.due_date,
    }));
  }, [data]);

  const [filter, setFilter] = useState<TaskFilter>("all");
  const [tasks, setTasks] = useState<TaskItem[]>([]);


  useEffect(() => {
    setTasks(mappedTasks);
  }, [mappedTasks]);

  const markAsCompleted = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id && t.status === "pending"
          ? { ...t, status: "completed" }
          : t
      )
    );
  };

  const counts = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "completed").length;
    return { completed, total: tasks.length };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    if (filter === "pending") return tasks.filter((t) => t.status === "pending");
    return tasks.filter((t) => t.status === "completed");
  }, [tasks, filter]);

  return (
    <div className="flex flex-col gap-4 p-1">
      <section aria-labelledby="overall-progress">
        <h2 id="overall-progress" className="text-sm text-background font-medium mb-2">
          Overall Progress
        </h2>
        <ProgressCard completed={counts.completed} total={counts.total} />
      </section>

      <FilterChips value={filter} onChange={setFilter} />

      <TaskList tasks={filteredTasks} onCompleteTask={markAsCompleted} />
    </div>
  );
}

