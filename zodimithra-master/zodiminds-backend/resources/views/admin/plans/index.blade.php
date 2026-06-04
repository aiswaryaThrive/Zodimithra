@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <!-- Header Section -->
                <div class="card shadow-lg border-0 mb-4">
                    <div class="card-body p-4 d-flex align-items-center justify-content-between">
                        <div>
                            <h2 class="mb-1 fw-bold text-primary">Subscription Plans</h2>
                            <p class="text-muted mb-0">Manage your subscription plans and pricing</p>
                        </div>
                        <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal" data-bs-target="#createPlanModal">
                            <i data-feather="plus" class="me-2" width="18"></i> Add New Plan
                        </button>
                    </div>
                </div>

                <!-- Plans Table -->
                <div class="card shadow-sm border-0">
                    <div class="card-body p-4">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle">
                                <thead class="table-light">
                                    <tr>
                                        <th class="ps-4">#</th>
                                        <th>Plan Name</th>
                                        <th>Created by</th>
                                        <th>Price</th>
                                        <th>Duration</th>
                                        <th>Articles</th>
                                        <th>Webinars</th>
                                        <th>Description</th>
                                        <th>Status</th>
                                        <th class="text-end pe-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @forelse($plans as $plan)
                                    <tr class="plan-row">
                                        <td class="ps-4 fw-semibold">{{ $plan->id }}</td>
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <div class="plan-icon bg-light-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                                                    <i data-feather="package" class="text-primary" width="18"></i>
                                                </div>
                                                <span class="fw-semibold">{{ $plan->name }}</span>
                                            </div>
                                        </td>

                                         <td>
                                            <span class="text-truncate d-inline-block" style="max-width: 200px;" title="{{ $plan->user_id }}">
                                                {{ $plan->user->name ?? 'Admin' }}
                                            </span>
                                        </td>
                                        <td>${{ number_format($plan->price, 2) }}</td>
                                        <td><span class="badge bg-light text-dark">{{ $plan->duration_days }} days</span></td>
                                        <td>{{ $plan->articles_limit ?? 'Unlimited' }}</td>
                                        <td>{{ $plan->webinars_limit ?? 'Unlimited' }}</td>
                                        <td>
                                            <span class="text-truncate d-inline-block" style="max-width: 200px;" title="{{ $plan->description }}">
                                                {{ $plan->description }}
                                            </span>
                                        </td>

                                        <td>
                                            @if($plan->is_active)
                                                <span class="badge bg-success rounded-pill">
                                                    <i data-feather="check-circle" class="me-1" width="14"></i> Active
                                                </span>
                                            @else
                                                <span class="badge bg-secondary rounded-pill">
                                                    <i data-feather="x-circle" class="me-1" width="14"></i> Inactive
                                                </span>
                                            @endif
                                        </td>
                                        <td class="text-end pe-4">
                                            <div class="btn-group" role="group">
                                                <button class="btn btn-sm btn-outline-warning rounded-start-pill edit-plan-btn" 
                                                    data-bs-toggle="modal" 
                                                    data-bs-target="#editPlanModal"
                                                    data-plan-id="{{ $plan->id }}"
                                                    data-plan-name="{{ $plan->name }}"
                                                    data-plan-price="{{ $plan->price }}"
                                                    data-plan-duration="{{ $plan->duration_days }}"
                                                    data-plan-articles="{{ $plan->articles_limit }}"
                                                    data-plan-webinars="{{ $plan->webinars_limit }}"
                                                    data-plan-description="{{ $plan->description }}"
                                                    data-plan-status="{{ $plan->is_active }}">
                                                    <i data-feather="edit" width="16"></i>
                                                </button>

                                                <form action="{{ route('plans.destroy', $plan->id) }}" method="POST">
                                                    @csrf
                                                    @method('DELETE')
                                                    <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill" onclick="return confirm('Are you sure you want to delete this plan?')">
                                                        <i data-feather="trash-2" width="16"></i>
                                                    </button>
                                                </form>
                                            </div>
                                        </td>
                                    </tr>
                                    @empty
                                    <tr>
                                        <td colspan="9" class="text-center py-5">
                                            <div class="mb-4">
                                                <i data-feather="package" class="text-muted" width="64"></i>
                                            </div>
                                            <h5 class="text-muted">No subscription plans found</h5>
                                            <p class="text-muted">Get started by creating your first subscription plan.</p>
                                        </td>
                                    </tr>
                                    @endforelse
                                </tbody>
                            </table>
                        </div> <!-- table-responsive -->
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Create Plan Modal -->
<div class="modal fade" id="createPlanModal" tabindex="-1" aria-labelledby="createPlanModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form method="POST" action="{{ route('plans.store') }}">
                @csrf
                <div class="modal-header bg-gradient-primary text-white border-0">
                    <h5 class="modal-title" id="createPlanModalLabel"><i data-feather="plus-circle" class="me-2"></i> Create New Plan</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Plan Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Basic, Premium" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Price ($) <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light rounded-start-pill">$</span>
                                <input type="number" step="0.01" name="price" class="form-control rounded-end-pill" placeholder="0.00" min="0" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Duration (Days) <span class="text-danger">*</span></label>
                            <input type="number" name="duration_days" class="form-control rounded-pill" value="30" min="1" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Status</label>
                            <select name="is_active" class="form-select rounded-pill">
                                <option value="1" selected>Active</option>
                                <option value="0">Inactive</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Articles Limit</label>
                            <input type="number" name="articles_limit" class="form-control rounded-pill" placeholder="Unlimited if empty" min="0">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Webinars Limit</label>
                            <input type="number" name="webinars_limit" class="form-control rounded-pill" placeholder="Unlimited if empty" min="0">
                        </div>
                        <div class="col-12">
                            <label class="form-label fw-semibold">Description</label>
                            <textarea name="description" class="form-control rounded-3" rows="3" placeholder="Describe the features and benefits of this plan..."></textarea>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary rounded-pill px-4 shadow-sm"><i data-feather="check" class="me-2"></i> Create Plan</button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- Edit Plan Modal -->
<div class="modal fade" id="editPlanModal" tabindex="-1" aria-labelledby="editPlanModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form method="POST" action="" id="editPlanForm">
                @csrf
                @method('PUT')
                <div class="modal-header bg-gradient-warning text-white border-0">
                    <h5 class="modal-title" id="editPlanModalLabel"><i data-feather="edit" class="me-2"></i> Edit Plan</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Plan Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="edit_plan_name" class="form-control rounded-pill" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Price ($) <span class="text-danger">*</span></label>
                            <input type="number" step="0.01" name="price" id="edit_plan_price" class="form-control rounded-pill" min="0" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Duration (Days) <span class="text-danger">*</span></label>
                            <input type="number" name="duration_days" id="edit_plan_duration" class="form-control rounded-pill" min="1" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Status</label>
                            <select name="is_active" id="edit_plan_status" class="form-select rounded-pill">
                                <option value="1">Active</option>
                                <option value="0">Inactive</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Articles Limit</label>
                            <input type="number" name="articles_limit" id="edit_plan_articles" class="form-control rounded-pill" min="0">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold">Webinars Limit</label>
                            <input type="number" name="webinars_limit" id="edit_plan_webinars" class="form-control rounded-pill" min="0">
                        </div>
                        <div class="col-12">
                            <label class="form-label fw-semibold">Description</label>
                            <textarea name="description" id="edit_plan_description" class="form-control rounded-3" rows="3"></textarea>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-warning rounded-pill px-4 shadow-sm"><i data-feather="save" class="me-2"></i> Update Plan</button>
                </div>
            </form>
        </div>
    </div>
</div>

<style>
    .card { transition: transform 0.2s, box-shadow 0.2s; }
    .card:hover { transform: translateY(-2px); box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
    .plan-row:hover { background-color: #f8f9fa; transform: translateX(4px); transition: all 0.2s; }
    .plan-icon { width: 36px; height: 36px; }
    .bg-gradient-primary { background: linear-gradient(135deg,#4e73df 0%,#224abe 100%); }
    .bg-gradient-warning { background: linear-gradient(135deg,#f6c23e 0%,#dda20a 100%); }
    .table th { border-top: none; font-weight:600; font-size:0.875rem; text-transform:uppercase; letter-spacing:0.5px; color:#6c757d; }
    .table td { vertical-align: middle; padding:1rem 0.75rem; }
    .modal-content { border-radius:1rem; overflow:hidden; }
    .form-control, .form-select { border:1px solid #e3e6f0; padding:0.5rem 1rem; }
    .form-control:focus, .form-select:focus { border-color:#4e73df; box-shadow:0 0 0 0.2rem rgba(78,115,223,0.25); }
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
    if(typeof feather!=='undefined'){ feather.replace(); }

    const editButtons = document.querySelectorAll('.edit-plan-btn');
    const editForm = document.getElementById('editPlanForm');

    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.dataset.planId;
            editForm.action = `/plans/${id}`;
            document.getElementById('edit_plan_name').value = this.dataset.planName;
            document.getElementById('edit_plan_price').value = this.dataset.planPrice;
            document.getElementById('edit_plan_duration').value = this.dataset.planDuration;
            document.getElementById('edit_plan_articles').value = this.dataset.planArticles || '';
            document.getElementById('edit_plan_webinars').value = this.dataset.planWebinars || '';
            document.getElementById('edit_plan_description').value = this.dataset.planDescription;
            document.getElementById('edit_plan_status').value = this.dataset.planStatus;
        });
    });
});
</script>
@endsection
