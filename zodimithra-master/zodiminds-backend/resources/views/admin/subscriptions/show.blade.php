@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <!-- Header Section -->
                <div class="card shadow-lg border-0 mb-4">
                    <div class="card-body p-4">
                        <div class="d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Subscription Details</h2>
                                <p class="text-muted mb-0">View detailed information about this subscription</p>
                            </div>
                            <a href="{{ route('subscriptions.index') }}" class="btn btn-outline-primary rounded-pill px-4">
                                <i data-feather="arrow-left" class="me-2"></i> Back to List
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Main Content -->
                <div class="row g-4">
                    <!-- User Details -->
                    <div class="col-lg-4 col-md-6">
                        <div class="card shadow-sm border-0 h-100">
                            <div class="card-header bg-gradient-primary text-white py-3 border-0">
                                <div class="d-flex align-items-center">
                                    <i data-feather="user" class="me-2"></i>
                                    <h5 class="mb-0 fw-semibold">User Details</h5>
                                </div>
                            </div>
                            <div class="card-body p-4">
                                <div class="d-flex align-items-center mb-3">
                                    <div class="avatar-md bg-light-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                                        <i data-feather="user" class="text-primary"></i>
                                    </div>
                                    <div>
                                        <h6 class="mb-0 fw-bold">{{ $subscription->user->name ?? "N/A"}}</h6>
                                        <small class="text-muted">Subscriber</small>
                                    </div>
                                </div>
                                <div class="mt-3">
                                    <div class="d-flex align-items-center">
                                        <i data-feather="phone" class="text-muted me-2" width="16"></i>
                                        <span>{{ $subscription->user->phone ?? 'N/A' }}</span>
                                    </div>
                                </div>
                                <div class="mt-3">
                                    <div class="d-flex align-items-center">
                                        <span class="text-muted me-2 ">Wallet Balance</span>
                                        <span class="badge bg-light text-dark fw-semibold me-2">${{ $subscription->user->wallet->balance }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Plan Details -->
                    <div class="col-lg-4 col-md-6">
                        <div class="card shadow-sm border-0 h-100">
                            <div class="card-header bg-gradient-success text-white py-3 border-0">
                                <div class="d-flex align-items-center">
                                    <i data-feather="package" class="me-2"></i>
                                    <h5 class="mb-0 fw-semibold">Plan Details</h5>
                                </div>
                            </div>
                            <div class="card-body p-4">
                                <div class="mb-3">
                                    <h4 class="text-success fw-bold">{{ $subscription->plan->name ?? 'N/A' }}</h4>
                                    <h3 class="fw-bold text-dark">${{ number_format($subscription->plan->price, 2 ?? 'N/A') }}</h3>
                                    <span class="badge bg-light-success text-success">{{ $subscription->plan->duration_days }} days</span>
                                </div>
                                
                                <div class="mt-3">
                                    <div class="d-flex justify-content-between mb-2">
                                        <span class="text-muted">Articles Limit:</span>
                                        <span class="fw-semibold">{{ $subscription->plan->articles_limit ?? 'Unlimited' }}</span>
                                    </div>
                                    <div class="d-flex justify-content-between mb-2">
                                        <span class="text-muted">Webinars Limit:</span>
                                        <span class="fw-semibold">{{ $subscription->plan->webinars_limit ?? 'Unlimited' }}</span>
                                    </div>
                                    <div class="d-flex justify-content-between mb-3">
                                        <span class="text-muted">Status:</span>
                                        @if($subscription->plan->is_active)
                                            <span class="badge bg-success">Active</span>
                                        @else
                                            <span class="badge bg-secondary">Inactive</span>
                                        @endif
                                    </div>
                                </div>
                                
                                <div class="mt-3 pt-3 border-top">
                                    <small class="text-muted">{{ $subscription->plan->description }}</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Subscription Info -->
                    <div class="col-lg-4 col-md-12">
                        <div class="card shadow-sm border-0 h-100">
                            <div class="card-header bg-gradient-info text-white py-3 border-0">
                                <div class="d-flex align-items-center">
                                    <i data-feather="calendar" class="me-2"></i>
                                    <h5 class="mb-0 fw-semibold">Subscription Info</h5>
                                </div>
                            </div>
                            <div class="card-body p-4">
                                <!-- Status Badge -->
                                <div class="text-center mb-4">
                                    @if($subscription->status == 'active')
                                        <span class="badge bg-success py-2 px-3 fs-6 rounded-pill">
                                            <i data-feather="check-circle" class="me-1" width="16"></i>
                                            {{ ucfirst($subscription->status) }}
                                        </span>
                                    @elseif($subscription->status == 'expired')
                                        <span class="badge bg-secondary py-2 px-3 fs-6 rounded-pill">
                                            <i data-feather="x-circle" class="me-1" width="16"></i>
                                            {{ ucfirst($subscription->status) }}
                                        </span>
                                    @else
                                        <span class="badge bg-warning text-dark py-2 px-3 fs-6 rounded-pill">
                                            <i data-feather="alert-circle" class="me-1" width="16"></i>
                                            {{ ucfirst($subscription->status) }}
                                        </span>
                                    @endif
                                </div>
                                
                                <!-- Timeline -->
                                <div class="mb-4">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="text-muted">Start Date</span>
                                        <span class="fw-semibold">{{ \Carbon\Carbon::parse($subscription->start_date)->format('d M, Y') }}</span>
                                    </div>
                                    <div class="progress mb-3" style="height: 6px;">
                                        <div class="progress-bar bg-info" role="progressbar" style="width: 50%" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <div class="d-flex justify-content-between align-items-center">
                                        <span class="text-muted">End Date</span>
                                        <span class="fw-semibold">{{ \Carbon\Carbon::parse($subscription->end_date)->format('d M, Y') }}</span>
                                    </div>
                                </div>
                                
                                <!-- Payment Info -->
                                <div class="mt-4 pt-3 border-top">
                                    <div class="d-flex align-items-center">
                                        <i data-feather="credit-card" class="text-muted me-2" width="16"></i>
                                        <span class="fw-semibold">Payment ID:</span>
                                    </div>
                                    <code class="mt-1 d-block text-truncate bg-light p-2 rounded">{{ $subscription->payment_id }}</code>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Additional Actions -->
                <div class="card shadow-sm border-0 mt-4">
                    <div class="card-body p-4">
                        <h6 class="mb-3 fw-semibold">Subscription Actions</h6>
                        <div class="d-flex gap-2 flex-wrap">
                            <button class="btn btn-outline-primary rounded-pill px-3">
                                <i data-feather="refresh-cw" class="me-1" width="16"></i> Renew
                            </button>
                            <button class="btn btn-outline-success rounded-pill px-3">
                                <i data-feather="download" class="me-1" width="16"></i> Export Details
                            </button>
                            <button class="btn btn-outline-warning rounded-pill px-3">
                                <i data-feather="edit" class="me-1" width="16"></i> Edit
                            </button>
                            <button class="btn btn-outline-danger rounded-pill px-3">
                                <i data-feather="trash-2" class="me-1" width="16"></i> Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .card {
        transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }
    
    .card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
    }
    
    .bg-gradient-primary {
        background: linear-gradient(135deg, #4e73df 0%, #224abe 100%);
    }
    
    .bg-gradient-success {
        background: linear-gradient(135deg, #1cc88a 0%, #13855c 100%);
    }
    
    .bg-gradient-info {
        background: linear-gradient(135deg, #36b9cc 0%, #258391 100%);
    }
    
    .avatar-md {
        width: 50px;
        height: 50px;
    }
    
    .border-top {
        border-top: 1px solid #e3e6f0 !important;
    }
</style>

<script>
    // Initialize Feather Icons
    document.addEventListener('DOMContentLoaded', function() {
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    });
</script>
@endsection