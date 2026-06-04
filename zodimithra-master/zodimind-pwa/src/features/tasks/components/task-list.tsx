import AnimatedWrapper from "@/components/common/AnimatedWrapper"
import TaskCard from "./task-card"

export type TaskItem = {
  id: string
  title: string
  description: string
  status: string
  due_date: string
}

type Props = {
  tasks: TaskItem[]
  onCompleteTask?: (id: string) => void
}

export default function TaskList({ tasks, onCompleteTask }: Props) {
  if (tasks?.length === 0) {
    return <p className="text-sm text-muted-foreground py-6">No tasks found for this filter.</p>
  }

  return (
    <div className="flex flex-col gap-4 pl-3">
      <AnimatedWrapper>
      {tasks?.map((t) => (
        <TaskCard
          task={t}
          onComplete={onCompleteTask}
        />
      ))}
      </AnimatedWrapper>
    </div>
  )
}
