import { useEffect, useState } from "react";
import {
  X,
  Calendar,
  Phone,
  Mail,
  User as UserIcon,
  MapPin,
  Clock,
  CheckCircle,
  Plus,
  Trash2,
  Edit2,
  FileText,
} from "lucide-react";
import {
  useAssignTaskMutation,
  useDeleteTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
} from "@/store/astrologers/astrologers-api";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
  image_url: string;
  role: string;
  gender: string | null;
  marital_status: string | null;
  date_of_birth: string | null;
  birth_time: string | null;
  birth_place: string | null;
  palm_images: {
    left: string | null;
    right: string | null;
  };
}

interface Task {
  id: number;
  customer_id: number;
  assigned_by: number;
  title: string;
  description: string | null;
  status: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

interface CustomerModalProps {
  customer: Customer;
  isOpen: boolean;
  onClose: () => void;
}

export function CustomerModal({
  customer,
  isOpen,
  onClose,
}: CustomerModalProps) {
  const { data: tasks } = useGetTasksQuery(
    { customer_id: customer?.customer_id },
    { skip: !customer?.customer_id }
  );
  const [assignTask] = useAssignTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();
  const [updateTask] = useUpdateTaskMutation();

  const [newTask, setNewTask] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");

  const [editingTask, setEditingTask] = useState<number | null>(null);
  const [editTaskTitle, setEditTaskTitle] = useState("");
  const [editTaskDescription, setEditTaskDescription] = useState("");
  const [editTaskDueDate, setEditTaskDueDate] = useState("");

  const [expandedDescriptions, setExpandedDescriptions] = useState<{
    [key: number]: boolean;
  }>({});

  const DESCRIPTION_LIMIT = 25; // word count before truncating

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not provided";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTaskDueDate = (dateString: string | null) => {
    if (!dateString) return "No due date";
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;

    const taskData: any = {
      customer_id: customer?.customer_id,
      title: newTask.trim(),
    };

    if (newTaskDescription.trim()) {
      taskData.description = newTaskDescription.trim();
    }

    if (newTaskDueDate) {
      taskData.due_date = newTaskDueDate;
    }

    await assignTask(taskData);

    setNewTask("");
    setNewTaskDescription("");
    setNewTaskDueDate("");
  };

  const handleDeleteTask = async (taskId: number) => {
    await deleteTask(taskId);
  };

  const startEditTask = (task: Task) => {
    setEditingTask(task.id);
    setEditTaskTitle(task.title);
    setEditTaskDescription(task.description || "");
    setEditTaskDueDate(
      task.due_date ? new Date(task.due_date).toISOString().split("T")[0] : ""
    );
  };

  const saveEditTask = async () => {
    if (!editingTask || !editTaskTitle.trim()) return;

    const updateData: any = {
      title: editTaskTitle.trim(),
    };

    if (editTaskDescription.trim()) {
      updateData.description = editTaskDescription.trim();
    }

    if (editTaskDueDate) {
      updateData.due_date = editTaskDueDate;
    }

    await updateTask({
      task_id: editingTask,
      data: updateData,
    }).unwrap();

    setEditingTask(null);
    setEditTaskTitle("");
    setEditTaskDescription("");
    setEditTaskDueDate("");
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditTaskTitle("");
    setEditTaskDescription("");
    setEditTaskDueDate("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-2xl"
        onClick={onClose}
      />
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-4xl bg-white/20 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold text-black">
                {customer?.name}
              </h2>
              <p className="text-gray-900">{customer?.role}</p>
            </div>
            <div
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <X className="w-6 h-6 text-gray-900" />
            </div>
          </div>

          <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
            <div className="p-6">
              {/* Profile Header */}
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={customer?.image_url ?? "user.png"}
                      alt={customer?.name}
                      className="w-32 h-32 rounded-2xl object-cover ring-4 ring-indigo-500/30"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm">
                      {customer?.gender || "Not specified"}
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-indigo-900" />
                        <div>
                          <p className="text-sm text-gray-900">Email</p>
                          <p className="text-white">{customer?.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-indigo-900" />
                        <div>
                          <p className="text-sm text-gray-900">Phone</p>
                          <p className="text-white">
                            {customer?.phone || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <UserIcon className="w-5 h-5 text-indigo-900" />
                        <div>
                          <p className="text-sm text-gray-900">
                            Marital Status
                          </p>
                          <p className="text-white capitalize">
                            {customer?.marital_status || "Not provided"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-indigo-900" />
                        <div>
                          <p className="text-sm text-gray-900">Date of Birth</p>
                          <p className="text-white">
                            {formatDate(customer?.date_of_birth)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-indigo-900" />
                        <div>
                          <p className="text-sm text-gray-900">Birth Time</p>
                          <p className="text-white">
                            {customer?.birth_time || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-indigo-900" />
                        <div>
                          <p className="text-sm text-gray-900">Birth Place</p>
                          <p className="text-white">
                            {customer?.birth_place || "Not provided"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Palm Images Section */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Palm Images
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-300">Left Palm</p>
                      {customer?.palm_images?.left && (
                        <a
                          href={customer?.palm_images?.left}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-900 hover:text-indigo-300 text-sm"
                        >
                          View Full
                        </a>
                      )}
                    </div>
                    {customer?.palm_images?.left ? (
                      <img
                        src={customer?.palm_images?.left}
                        alt="Left Palm"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="h-48 flex items-center justify-center bg-white/10 rounded-lg">
                        <p className="text-gray-800">No image available</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-300">Right Palm</p>
                      {customer?.palm_images?.right && (
                        <a
                          href={customer?.palm_images?.right}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-900 hover:text-indigo-300 text-sm"
                        >
                          View Full
                        </a>
                      )}
                    </div>
                    {customer?.palm_images?.right ? (
                      <img
                        src={customer?.palm_images?.right}
                        alt="Right Palm"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="h-48 flex items-center justify-center bg-white/10 rounded-lg">
                        <p className="text-gray-800">No image available</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Tasks Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white">
                    Tasks for Customer
                  </h3>
                  <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">
                    {tasks?.tasks?.length || 0} tasks
                  </span>
                </div>

                {/* Add New Task Form */}
                <div className="mb-6 p-4 bg-white/5 rounded-xl">
                  <h4 className="text-white mb-3 font-medium">Add New Task</h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                      placeholder="Task title *"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      onKeyPress={(e) => e.key === "Enter" && addTask()}
                    />

                    <textarea
                      value={newTaskDescription}
                      onChange={(e) => setNewTaskDescription(e.target.value)}
                      placeholder="Task description (optional)"
                      rows={2}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />

                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        value={newTaskDueDate}
                        onChange={(e) => setNewTaskDueDate(e.target.value)}
                        className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <span className="text-gray-400 text-sm">
                        Due date (optional)
                      </span>
                    </div>

                    <div className="flex justify-end">
                      <div
                        onClick={addTask}
                        disabled={!newTask.trim()}
                        className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-5 h-5" />
                        Add Task
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tasks List */}
                <div className="space-y-3">
                  {tasks?.tasks?.map((task) => (
                    <div
                      key={task?.id}
                      className="bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      {editingTask === task?.id ? (
                        <div className="p-4 space-y-3">
                          <input
                            type="text"
                            value={editTaskTitle}
                            onChange={(e) => setEditTaskTitle(e.target.value)}
                            placeholder="Task title *"
                            className="w-full px-4 py-2 bg-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            autoFocus
                          />

                          <textarea
                            value={editTaskDescription}
                            onChange={(e) =>
                              setEditTaskDescription(e.target.value)
                            }
                            placeholder="Task description (optional)"
                            rows={2}
                            className="w-full px-4 py-2 bg-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                          />

                          <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-gray-400" />
                            <input
                              type="date"
                              value={editTaskDueDate}
                              onChange={(e) =>
                                setEditTaskDueDate(e.target.value)
                              }
                              className="px-4 py-2 bg-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>

                          <div className="flex justify-end gap-2 pt-2">
                            <div
                              onClick={cancelEdit}
                              className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                            >
                              Cancel
                            </div>
                            <div
                              onClick={saveEditTask}
                              disabled={!editTaskTitle.trim()}
                              className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Save
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 flex items-center justify-center bg-indigo-500/20 rounded-lg">
                                  <CheckCircle className="w-4 h-4 text-indigo-900" />
                                </div>
                                <div>
                                  <h4 className="text-white font-medium">
                                    {task?.title}
                                  </h4>
                                  <div className="flex items-center gap-3 mt-1">
                                    {task?.due_date && (
                                      <span className="flex items-center gap-1 text-xs px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full">
                                        <Calendar className="w-3 h-3" />
                                        {formatTaskDueDate(task?.due_date)}
                                      </span>
                                    )}
                                    <span
                                      className={`text-xs px-2 py-1 rounded-full ${task?.status === "pending"
                                        ? "bg-yellow-500/20 text-yellow-300"
                                        : "bg-green-500/20 text-green-300"
                                        }`}
                                    >
                                      {task?.status}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {task?.description &&
                                (() => {
                                  const words = task.description.split(" ");
                                  const isLong =
                                    words.length > DESCRIPTION_LIMIT;
                                  const isExpanded =
                                    expandedDescriptions[task.id] || false;

                                  const shownText = isExpanded
                                    ? task.description
                                    : isLong
                                      ? words
                                        .slice(0, DESCRIPTION_LIMIT)
                                        .join(" ") + "..."
                                      : task.description;

                                  return (
                                    <div className="ml-11 mt-2 flex flex-col gap-1">
                                      <div className="flex items-start gap-2 w-[200px]">
                                        <FileText className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                        <p className=" text-gray-300 text-sm ">
                                          {shownText}
                                        </p>
                                      </div>

                                      {isLong && (
                                        <div
                                          className="text-indigo-500 text-xs ml-6 underline hover:text-indigo-200"
                                          onClick={() =>
                                            setExpandedDescriptions((prev) => ({
                                              ...prev,
                                              [task.id]: !isExpanded,
                                            }))
                                          }
                                        >
                                          {isExpanded
                                            ? "Read Less"
                                            : "Read More"}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })()}
                            </div>

                            <div className="flex items-center gap-2">
                              <div
                                onClick={() => startEditTask(task)}
                                className="p-2 text-gray-900 hover:text-yellow-400 transition-colors"
                              >
                                <Edit2 className="w-4 h-4" />
                              </div>
                              <div
                                onClick={() => handleDeleteTask(task?.id)}
                                className="p-2 text-gray-900 hover:text-red-400 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {(!tasks?.tasks || tasks?.tasks?.length === 0) && (
                    <div className="text-center py-8 text-gray-500">
                      <p>No tasks added yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
