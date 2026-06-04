import { ClipboardCheck, Calendar } from 'lucide-react';

export interface Customer {
  customer_id: number;
  name: string;
  avatar: string;
  lastSession: string;
  assignedTasks: number;
}

interface TaskCardProps {
  customer: Customer;
  onAssignTask: () => void;
}

export function TaskCard({ customer, onAssignTask }: TaskCardProps) {
  return (
    <div className="bg-white/20 rounded-2xl p-4 shadow-md hover:shadow-lg transition-all border border-indigo-100/50 mb-3 cursor-pointer">
      <div className="flex gap-3">
        <img
          src={customer.avatar}
          alt={customer.name}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100"
        />

        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 mb-1">{customer.name}</h3>
          
          <div className="flex items-center gap-1 text-gray-600 text-sm mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Last session: {customer.lastSession}</span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>{customer.assignedTasks} tasks assigned</span>
            </div>
          </div>

          <div
            onClick={onAssignTask}
            className="w-full px-4 py-2.5 bg-white/30 text-black rounded-xl hover:shadow-lg transition-all text-sm text-center"
          >
            Assign New Task
          </div>
        </div>
      </div>
    </div>
  );
}
