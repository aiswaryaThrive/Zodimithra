@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="container-fluid">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
                <h3 class="mb-0">Customer Details</h3>

                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb align-items-center mb-0 lh-1">
                        <li class="breadcrumb-item">
                            <a href="{{ route('dashboard') }}" class="d-flex align-items-center text-decoration-none">
                                <i class="ri-home-8-line fs-15 text-primary me-1"></i>
                                <span class="text-body fs-14 hover">Dashboard</span>
                            </a>
                        </li>
                        <li class="breadcrumb-item">
                            <a href="{{ route('customer.index') }}" class="text-decoration-none">
                                <span class="text-body fs-14 hover">Customers</span>
                            </a>
                        </li>
                        <li class="breadcrumb-item active" aria-current="page">
                            <span class="text-secondary">Customer Details</span>
                        </li>
                    </ol>
                </nav>
            </div>

            <div class="row">
                <div class="col-12">
                    <div class="card bg-white rounded-10 border border-white mb-4">
                        <div class="card-body p-4">
                            <div class="d-flex justify-content-between align-items-center mb-4">
                                <h4 class="card-title mb-0">Customer Information</h4>
                                <div class="d-flex gap-2">
                                    <a href="{{ route('customer.edit', $customer->id) }}"
                                        class="btn btn-primary fw-normal text-white">
                                        <i class="ri-edit-line me-1"></i> Edit Customer
                                    </a>
                                    <a href="{{ route('customer.index') }}" class="btn btn-outline-secondary fw-normal">
                                        <i class="ri-arrow-left-line me-1"></i> Back to List
                                    </a>
                                </div>
                            </div>

                            <!-- Tabs Navigation -->
                            <ul class="nav nav-tabs mb-4" id="customerTabs" role="tablist">
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link active" id="profile-tab" data-bs-toggle="tab"
                                        data-bs-target="#profile" type="button" role="tab" aria-controls="profile"
                                        aria-selected="true">
                                        <i class="ri-user-line me-1"></i> Profile
                                    </button>
                                </li>
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link" id="tasks-tab" data-bs-toggle="tab" data-bs-target="#tasks"
                                        type="button" role="tab" aria-controls="tasks" aria-selected="false">
                                        <i class="ri-task-line me-1"></i> Tasks
                                        @if ($tasks->count() > 0)
                                            <span class="badge bg-primary ms-1">{{ $tasks->count() }}</span>
                                        @endif
                                    </button>
                                </li>
                            </ul>

                            <!-- Tabs Content -->
                            <div class="tab-content" id="customerTabsContent">
                                <!-- Profile Tab -->
                                <div class="tab-pane fade show active" id="profile" role="tabpanel"
                                    aria-labelledby="profile-tab">
                                    <div class="row">
                                        <!-- Profile Section -->
                                        <div class="col-lg-4 mb-4">
                                            <div class="card border-0 shadow-sm h-100">
                                                <div class="card-body text-center p-4">
                                                    <div class="position-relative d-inline-block mb-3">
                                                        @if ($customer->user->image)
                                                            <img src="{{ asset('storage/' . $customer->user->image) }}"
                                                                alt="Profile Image" class="rounded-circle shadow"
                                                                width="120" height="120">
                                                        @else
                                                            <div class="rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto"
                                                                style="width: 120px; height: 120px;">
                                                                <i class="ri-user-line text-muted"
                                                                    style="font-size: 48px;"></i>
                                                            </div>
                                                        @endif
                                                    </div>
                                                    <h5 class="mb-1">{{ $customer->user->name }}</h5>
                                                    <p class="text-muted mb-3">{{ $customer->user->phone }}</p>
                                                    <!-- Wallet Balance -->
                                                    <div class="bg-light rounded p-3 mb-3">
                                                        <div class="d-flex justify-content-between align-items-center">
                                                            <span class="fw-medium">Wallet Balance</span>
                                                            <span
                                                                class="fs-5 fw-bold text-success">₹{{ number_format($customer->user->wallet->balance ?? 0) }}</span>
                                                        </div>
                                                    </div>

                                                    <div class="d-flex justify-content-center gap-2 mt-3">
                                                        <button class="btn btn-sm btn-outline-primary"
                                                            data-bs-toggle="modal" data-bs-target="#addBalanceModal">
                                                            <i class="ri-wallet-line me-1"></i> Add Balance
                                                        </button>
                                                        <button class="btn btn-sm btn-outline-secondary"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#transactionHistoryModal">
                                                            <i class="ri-history-line me-1"></i> History
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Personal Details -->
                                        <div class="col-lg-8 mb-4">
                                            <div class="card border-0 shadow-sm h-100">
                                                <div class="card-header bg-transparent border-bottom-0 py-3">
                                                    <h5 class="mb-0 text-primary">
                                                        <i class="ri-user-settings-line me-2"></i> Personal Details
                                                    </h5>
                                                </div>
                                                <div class="card-body">
                                                    <div class="row">
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Full
                                                                Name</label>
                                                            <p class="mb-0 fs-6">{{ $customer->user->name }}</p>
                                                        </div>
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Phone
                                                                Number</label>
                                                            <p class="mb-0 fs-6">{{ $customer->user->phone }}</p>
                                                        </div>
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Gender</label>
                                                            <p class="mb-0 fs-6 text-capitalize">
                                                                @if ($customer->gender)
                                                                    <span
                                                                        class="badge bg-light text-dark">{{ $customer->gender }}</span>
                                                                @else
                                                                    <span class="text-muted">Not specified</span>
                                                                @endif
                                                            </p>
                                                        </div>
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Marital
                                                                Status</label>
                                                            <p class="mb-0 fs-6 text-capitalize">
                                                                @if ($customer->marital_status)
                                                                    <span
                                                                        class="badge bg-light text-dark">{{ $customer->marital_status }}</span>
                                                                @else
                                                                    <span class="text-muted">Not specified</span>
                                                                @endif
                                                            </p>
                                                        </div>
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Date of
                                                                Birth</label>
                                                            <p class="mb-0 fs-6">
                                                                @if ($customer->date_of_birth)
                                                                    {{ \Carbon\Carbon::parse($customer->date_of_birth)->format('M d, Y') }}
                                                                @else
                                                                    <span class="text-muted">Not specified</span>
                                                                @endif
                                                            </p>
                                                        </div>
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Birth
                                                                Time</label>
                                                            <p class="mb-0 fs-6">
                                                                @if ($customer->birth_time)
                                                                    {{ \Carbon\Carbon::parse($customer->birth_time)->format('h:i A') }}
                                                                @else
                                                                    <span class="text-muted">Not specified</span>
                                                                @endif
                                                            </p>
                                                        </div>
                                                        <div class="col-12 mb-3">
                                                            <label class="form-label text-muted small mb-1">Birth
                                                                Place</label>
                                                            <p class="mb-0 fs-6">
                                                                @if ($customer->birth_place)
                                                                    {{ $customer->birth_place }}
                                                                @else
                                                                    <span class="text-muted">Not specified</span>
                                                                @endif
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Palm Images -->
                                        <div class="col-12">
                                            <div class="card border-0 shadow-sm">
                                                <div class="card-header bg-transparent border-bottom-0 py-3">
                                                    <h5 class="mb-0 text-primary">
                                                        <i class="ri-hand-heart-line me-2"></i> Palm Images
                                                    </h5>
                                                </div>
                                                <div class="card-body">
                                                    <div class="row">
                                                        <div class="col-md-6 text-center mb-3">
                                                            <label class="form-label text-muted small mb-2 d-block">Left
                                                                Palm</label>
                                                            @if ($customer->palm_left)
                                                                <img src="{{ asset('storage/' . $customer->palm_left) }}"
                                                                    alt="Left Palm" class="img-fluid rounded shadow-sm"
                                                                    style="max-height: 200px;">
                                                            @else
                                                                <div class="bg-light rounded d-flex align-items-center justify-content-center"
                                                                    style="height: 200px;">
                                                                    <div class="text-center">
                                                                        <i class="ri-image-line text-muted mb-2"
                                                                            style="font-size: 48px;"></i>
                                                                        <p class="text-muted mb-0">No image available</p>
                                                                    </div>
                                                                </div>
                                                            @endif
                                                        </div>
                                                        <div class="col-md-6 text-center mb-3">
                                                            <label class="form-label text-muted small mb-2 d-block">Right
                                                                Palm</label>
                                                            @if ($customer->palm_right)
                                                                <img src="{{ asset('storage/' . $customer->palm_right) }}"
                                                                    alt="Right Palm" class="img-fluid rounded shadow-sm"
                                                                    style="max-height: 200px;">
                                                            @else
                                                                <div class="bg-light rounded d-flex align-items-center justify-content-center"
                                                                    style="height: 200px;">
                                                                    <div class="text-center">
                                                                        <i class="ri-image-line text-muted mb-2"
                                                                            style="font-size: 48px;"></i>
                                                                        <p class="text-muted mb-0">No image available</p>
                                                                    </div>
                                                                </div>
                                                            @endif
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Tasks Tab -->
                                <div class="tab-pane fade" id="tasks" role="tabpanel" aria-labelledby="tasks-tab">
                                    <div class="d-flex justify-content-between align-items-center mb-4">
                                        <h5 class="mb-0">Assigned Tasks</h5>
                                        {{-- <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#assignTaskModal">
                                        <i class="ri-add-line me-1"></i> Assign New Task
                                    </button> --}}
                                    </div>

                                    @if ($tasks->count() > 0)
                                        <div class="table-responsive">
                                            <table class="table table-striped table-hover">
                                                <thead>
                                                    <tr>
                                                        <th>Title</th>
                                                        <th>Description</th>
                                                        <th>Status</th>
                                                        <th>Due Date</th>
                                                        <th>Assigned By</th>
                                                        {{-- <th>Actions</th> --}}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    @foreach ($tasks as $task)
                                                        <tr>
                                                            <td class="fw-medium">{{ $task->title }}</td>
                                                            <td>
                                                                @if ($task->description)
                                                                    <span class="d-inline-block text-truncate"
                                                                        style="max-width: 200px;" data-bs-toggle="tooltip"
                                                                        title="{{ $task->description }}">
                                                                        {{ $task->description }}
                                                                    </span>
                                                                @else
                                                                    <span class="text-muted">No description</span>
                                                                @endif
                                                            </td>
                                                            <td>
                                                                <span
                                                                    class="badge
                                                                @if ($task->status == 'completed') bg-success
                                                                @elseif($task->status == 'in_progress') bg-warning
                                                                @else bg-secondary @endif">
                                                                    {{ ucfirst(str_replace('_', ' ', $task->status)) }}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                @if ($task->due_date)
                                                                    {{ \Carbon\Carbon::parse($task->due_date)->format('M d, Y') }}
                                                                    @if ($task->due_date < now() && $task->status != 'completed')
                                                                        <span class="badge bg-danger ms-1">Overdue</span>
                                                                    @endif
                                                                @else
                                                                    <span class="text-muted">No due date</span>
                                                                @endif
                                                            </td>
                                                            <td>{{ $task->assignedBy->name }}</td>
                                                        </tr>
                                                    @endforeach
                                                </tbody>
                                            </table>
                                        </div>

                                        <!-- Task Statistics -->
                                        <div class="row mt-4">
                                            <div class="col-md-3">
                                                <div class="card bg-primary text-white">
                                                    <div class="card-body text-center py-3">
                                                        <h4 class="mb-0">
                                                            {{ $tasks->where('status', 'pending')->count() }}</h4>
                                                        <small>Pending Tasks</small>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="col-md-3">
                                                <div class="card bg-warning text-dark">
                                                    <div class="card-body text-center py-3">
                                                        <h4 class="mb-0">
                                                            {{ $tasks->where('status', 'in_progress')->count() }}</h4>
                                                        <small>In Progress</small>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="col-md-3">
                                                <div class="card bg-success text-white">
                                                    <div class="card-body text-center py-3">
                                                        <h4 class="mb-0">
                                                            {{ $tasks->where('status', 'completed')->count() }}</h4>
                                                        <small>Completed</small>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="col-md-3">
                                                <div class="card bg-info text-white">
                                                    <div class="card-body text-center py-3">
                                                        <h4 class="mb-0">{{ $tasks->count() }}</h4>
                                                        <small>Total Tasks</small>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    @else
                                        <div class="text-center py-5">
                                            <i class="ri-task-line text-muted mb-3" style="font-size: 64px;"></i>
                                            <h5 class="text-muted">No tasks assigned yet</h5>
                                            <p class="text-muted mb-4">Get started by assigning a new task to this
                                                customer.</p>
                                            <button class="btn btn-primary" data-bs-toggle="modal"
                                                data-bs-target="#assignTaskModal">
                                                <i class="ri-add-line me-1"></i> Assign First Task
                                            </button>
                                        </div>
                                    @endif
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Add Balance Modal -->
    <div class="modal fade" id="addBalanceModal" tabindex="-1" aria-labelledby="addBalanceModalLabel"
        aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="addBalanceModalLabel">Add Wallet Balance</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <form action="{{ route('customer.addBalance', $customer->id) }}" method="POST">
                    @csrf
                    <div class="modal-body">
                        <div class="mb-3">
                            <label for="amount" class="form-label">Amount</label>
                            <div class="input-group">
                                <span class="input-group-text">₹</span>
                                <input type="number" class="form-control" id="amount" name="amount" min="0"
                                    step="0.01" required>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="notes" class="form-label">Notes (Optional)</label>
                            <textarea class="form-control" id="notes" name="notes" rows="3"></textarea>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Balance</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Transaction History Modal -->
    <div class="modal fade" id="transactionHistoryModal" tabindex="-1" aria-labelledby="transactionHistoryModalLabel"
        aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="transactionHistoryModalLabel">Transaction History</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    @if ($transactions->count() > 0)
                        <div class="table-responsive">
                            <table class="table table-striped">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Type</th>
                                        <th>Amount</th>
                                        <th>Notes</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($transactions as $transaction)
                                        <tr>
                                            <td>{{ $transaction->created_at->format('M d, Y h:i A') }}</td>
                                            <td>
                                                <span
                                                    class="badge {{ $transaction->type === 'deposit' ? 'bg-success' : 'bg-danger' }}">
                                                    {{ ucfirst($transaction->type) }}
                                                </span>
                                            </td>
                                            <td>₹{{ number_format($transaction->amount, 2) }}</td>
                                            <td>{{ $transaction->meta['description'] ?? 'Plan purchased' }}</td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                    @else
                        <div class="text-center py-4">
                            <i class="ri-history-line text-muted mb-3" style="font-size: 48px;"></i>
                            <p class="text-muted">No transaction history available.</p>
                        </div>
                    @endif
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Assign Task Modal -->
    <div class="modal fade" id="assignTaskModal" tabindex="-1" aria-labelledby="assignTaskModalLabel"
        aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="assignTaskModalLabel">Assign New Task</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <form {{-- action="{{ route('customer.tasks.store', $customer->id) }}" --}} method="POST">
                    @csrf
                    <div class="modal-body">
                        <div class="mb-3">
                            <label for="title" class="form-label">Task Title <span
                                    class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="title" name="title" required>
                        </div>
                        <div class="mb-3">
                            <label for="description" class="form-label">Description</label>
                            <textarea class="form-control" id="description" name="description" rows="3"></textarea>
                        </div>
                        <div class="mb-3">
                            <label for="status" class="form-label">Status</label>
                            <select class="form-select" id="status" name="status">
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label for="due_date" class="form-label">Due Date</label>
                            <input type="date" class="form-control" id="due_date" name="due_date">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Assign Task</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Task Modal -->
    <div class="modal fade" id="editTaskModal" tabindex="-1" aria-labelledby="editTaskModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="editTaskModalLabel">Edit Task</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <form id="editTaskForm" method="POST">
                    @csrf
                    @method('PUT')
                    <div class="modal-body">
                        <div class="mb-3">
                            <label for="edit_title" class="form-label">Task Title <span
                                    class="text-danger">*</span></label>
                            <input type="text" class="form-control" id="edit_title" name="title" required>
                        </div>
                        <div class="mb-3">
                            <label for="edit_description" class="form-label">Description</label>
                            <textarea class="form-control" id="edit_description" name="description" rows="3"></textarea>
                        </div>
                        <div class="mb-3">
                            <label for="edit_status" class="form-label">Status</label>
                            <select class="form-select" id="edit_status" name="status">
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label for="edit_due_date" class="form-label">Due Date</label>
                            <input type="date" class="form-control" id="edit_due_date" name="due_date">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Update Task</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

@endsection

@push('scripts')
    <script>
        // Initialize tooltips
        document.addEventListener('DOMContentLoaded', function() {
            var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
            var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
                return new bootstrap.Tooltip(tooltipTriggerEl)
            });

            // Edit Task Modal functionality
            var editTaskModal = document.getElementById('editTaskModal')
            if (editTaskModal) {
                editTaskModal.addEventListener('show.bs.modal', function(event) {
                    var button = event.relatedTarget
                    var taskId = button.getAttribute('data-task-id')
                    var taskTitle = button.getAttribute('data-task-title')
                    var taskDescription = button.getAttribute('data-task-description')
                    var taskStatus = button.getAttribute('data-task-status')
                    var taskDueDate = button.getAttribute('data-task-due-date')

                    // Update the modal's content
                    var modalTitle = editTaskModal.querySelector('.modal-title')
                    var titleInput = editTaskModal.querySelector('#edit_title')
                    var descriptionInput = editTaskModal.querySelector('#edit_description')
                    var statusInput = editTaskModal.querySelector('#edit_status')
                    var dueDateInput = editTaskModal.querySelector('#edit_due_date')
                    var form = editTaskModal.querySelector('#editTaskForm')

                    modalTitle.textContent = 'Edit Task: ' + taskTitle
                    titleInput.value = taskTitle
                    descriptionInput.value = taskDescription || ''
                    statusInput.value = taskStatus

                    if (taskDueDate) {
                        dueDateInput.value = taskDueDate
                    } else {
                        dueDateInput.value = ''
                    }



                })
            }
        });
    </script>
@endpush
