import { useState } from 'react';
import { Search } from 'lucide-react';

import { TaskCard, type Customer } from './TaskCard';
import { AppBar } from '@/features/common/components/app-bar';
import { useGetAssignedTasksQuery } from '@/store/astrologers/astrologers-api';
import { CustomerModal } from '../components/CustomerModal';
import { useGetUserQuery } from '@/store/auth/api/auth-api';

export function AssignTasksPage() {
  const [showAssignTask, setShowAssignTask] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const { data, isLoading } = useGetAssignedTasksQuery({});
  const customers: Customer[] = data?.customers || [];


  const { data: customerResponse } = useGetUserQuery(selectedCustomerId!, {
    skip: !selectedCustomerId,
  });
  const customerData = customerResponse?.data;

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAssignTask = (customer: Customer) => {
    setSelectedCustomerId(customer.user_id);
    setShowAssignTask(true);
  };

  // Modal view
  if (showAssignTask && selectedCustomerId && customerData) {
    return (
      <CustomerModal
        customer={customerData}
        isOpen
        onClose={() => {
          setShowAssignTask(false);
          setSelectedCustomerId(null);
        }}
      />
    );
  }

  return (
    <div className="h-screen overflow-y-auto pb-32">
      {/* Header */}
      <div className="text-white pb-4 rounded-b-3xl">
        <AppBar title="Customer Tasks" />

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-300" />
          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white"
          />
        </div>
      </div>

      {/* Customer List */}
      <div className="py-4">
        <p className="text-gray-700 mb-4">{filteredCustomers.length} customers</p>

        {isLoading && <p className="text-center text-gray-600 mt-10">Loading...</p>}

        {filteredCustomers.map((customer) => (
          <TaskCard
            key={customer.customer_id}
            customer={customer}
            onAssignTask={() => handleAssignTask(customer)}
          />
        ))}

        {!isLoading && filteredCustomers.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No customers found.</p>
        )}
      </div>
    </div>
  );
}
