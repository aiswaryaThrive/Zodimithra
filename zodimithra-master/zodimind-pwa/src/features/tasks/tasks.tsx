import { AppBar } from "../common/components/app-bar";
import TasksClient from "./components/tasks-client";


export default function TasksPage() {
  return (

      <div className="h-screen overflow-y-auto pb-32">
       <AppBar title="My Tasks"/>
        <TasksClient />
      </div>

  )
}
