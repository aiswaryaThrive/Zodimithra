@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Astrologer Details</h3>

            <nav aria-label="breadcrumb">
                <ol class="breadcrumb align-items-center mb-0 lh-1">
                    <li class="breadcrumb-item">
                        <a href="{{ route('dashboard') }}" class="d-flex align-items-center text-decoration-none">
                            <i class="ri-home-8-line fs-15 text-primary me-1"></i>
                            <span class="text-body fs-14 hover">Dashboard</span>
                        </a>
                    </li>
                    <li class="breadcrumb-item">
                        <a href="{{ route('astrologer.index') }}" class="text-decoration-none">
                            <span class="text-body fs-14 hover">Astrologers</span>
                        </a>
                    </li>
                    <li class="breadcrumb-item active" aria-current="page">
                        <span class="text-secondary">Astrologer Details</span>
                    </li>
                </ol>
            </nav>
        </div>

        <div class="row">
            <div class="col-12">
                <div class="card bg-white rounded-10 border border-white mb-4">
                    <div class="card-body p-4">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h4 class="card-title mb-0">Astrologer Information</h4>
                            <div class="d-flex gap-2">
                                <a href="{{ route('astrologer.edit', $astrologer->id) }}" class="btn btn-primary fw-normal text-white">
                                    <i class="ri-edit-line me-1"></i> Edit Astrologer
                                </a>
                                <a href="{{ route('astrologer.index') }}" class="btn btn-outline-secondary fw-normal">
                                    <i class="ri-arrow-left-line me-1"></i> Back to List
                                </a>
                            </div>
                        </div>

                        <!-- Tabs Navigation -->
                        <ul class="nav nav-tabs nav-tabs-bordered" id="astrologerTabs" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link active" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile" type="button" role="tab">
                                    <i class="ri-user-line me-1"></i> Profile
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link" id="sessions-tab" data-bs-toggle="tab" data-bs-target="#sessions" type="button" role="tab">
                                    <i class="ri-live-line me-1"></i> Live Sessions
                                    <span class="badge bg-primary ms-1">{{ $sessions->count() }}</span>
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link" id="plans-tab" data-bs-toggle="tab" data-bs-target="#plans" type="button" role="tab">
                                    <i class="ri-price-tag-3-line me-1"></i> Subscription Plans
                                    <span class="badge bg-primary ms-1">{{ $plans->count() }}</span>
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link" id="payments-tab" data-bs-toggle="tab" data-bs-target="#payments" type="button" role="tab">
                                    <i class="ri-money-dollar-circle-line me-1"></i> Payments
                                    <span class="badge bg-primary ms-1">{{ $payments->count() }}</span>
                                </button>
                            </li>
                        </ul>

                        <!-- Tab Content -->
                        <div class="tab-content pt-4" id="astrologerTabsContent">
                            <!-- Profile Tab -->
                            <div class="tab-pane fade show active" id="profile" role="tabpanel">
                                <!-- ... (existing profile tab content remains the same) ... -->
                                <div class="row">
                                    <!-- Profile Section -->
                                    <div class="col-lg-4 mb-4">
                                        <div class="card border-0 shadow-sm h-100">
                                            <div class="card-body text-center p-4">
                                                <div class="position-relative d-inline-block mb-3">
                                                    @if($astrologer->user->image)
                                                        <img src="{{ asset('storage/'.$astrologer->user->image) }}" 
                                                             alt="Profile Image" 
                                                             class="rounded-circle shadow" 
                                                             width="120" height="120" style="object-fit: cover;">
                                                    @else
                                                        <div class="rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto" 
                                                             style="width: 120px; height: 120px;">
                                                            <i class="ri-user-line text-muted" style="font-size: 48px;"></i>
                                                        </div>
                                                    @endif
                                                    
                                                    <!-- Availability Badge -->
                                                    <span class="position-absolute bottom-0 end-0 badge {{ $astrologer->availability_status == 'online' ? 'bg-success' : 'bg-secondary' }}">
                                                        {{ ucfirst($astrologer->availability_status) }}
                                                    </span>
                                                </div>
                                                
                                                <h5 class="mb-1">{{ $astrologer->user->name }}</h5>
                                                <p class="text-muted mb-2">{{ $astrologer->user->phone }}</p>
                                                
                                                <!-- Rating -->
                                                <div class="mb-3">
                                                    <div class="d-flex align-items-center justify-content-center">
                                                        <div class="star-rating me-2">
                                                            @for($i = 1; $i <= 5; $i++)
                                                                <i class="ri-star-fill {{ $i <= $astrologer->rating ? 'text-warning' : 'text-light' }}"></i>
                                                            @endfor
                                                        </div>
                                                        <span class="fw-medium">({{ number_format($astrologer->rating, 1) }})</span>
                                                    </div>
                                                </div>

                                                <!-- Verification Status -->
                                                <div class="mb-3">
                                                    @if($astrologer->verified)
                                                        <span class="badge bg-success">
                                                            <i class="ri-checkbox-circle-line me-1"></i> Verified
                                                        </span>
                                                    @else
                                                        <span class="badge bg-secondary">
                                                            <i class="ri-time-line me-1"></i> Pending Verification
                                                        </span>
                                                    @endif
                                                </div>

                                                <!-- Quick Stats -->
                                                <div class="bg-light rounded p-3">
                                                    <div class="row text-center">
                                                        <div class="col-6 border-end">
                                                            <h6 class="mb-1 fw-bold text-primary">{{ $astrologer->total_sessions ?? 0 }}</h6>
                                                            <small class="text-muted">Total Sessions</small>
                                                        </div>
                                                        <div class="col-6">
                                                            <h6 class="mb-1 fw-bold text-success">₹{{ $astrologer->price_per_minute ?? 0 }}</h6>
                                                            <small class="text-muted">Per Minute</small>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Personal & Professional Details -->
                                    <div class="col-lg-8 mb-4">
                                        <div class="card border-0 shadow-sm h-100">
                                            <div class="card-header bg-transparent border-bottom-0 py-3">
                                                <h5 class="mb-0 text-primary">
                                                    <i class="ri-user-settings-line me-2"></i> Personal & Professional Details
                                                </h5>
                                            </div>
                                            <div class="card-body">
                                                <div class="row">
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Full Name</label>
                                                        <p class="mb-0 fs-6">{{ $astrologer->user->name }}</p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Phone Number</label>
                                                        <p class="mb-0 fs-6">{{ $astrologer->user->phone }}</p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Experience</label>
                                                        <p class="mb-0 fs-6">
                                                            @if($astrologer->experience)
                                                                <span class="badge bg-info text-dark">{{ $astrologer->experience }} years</span>
                                                            @else
                                                                <span class="text-muted">Not specified</span>
                                                            @endif
                                                        </p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Price Per Minute</label>
                                                        <p class="mb-0 fs-6 fw-bold text-success">₹{{ $astrologer->price_per_minute ?? 0 }}</p>
                                                    </div>

                                                    @if(($astrologer->commission_rate > 0))
                                                        <div class="col-md-6 mb-3">
                                                            <label class="form-label text-muted small mb-1">Platform Commission</label>
                                                            <p class="mb-0 fs-6 fw-bold text-danger">
                                                                {{ rtrim(rtrim(number_format($astrologer->commission_rate, 2), '0'), '.') }}%
                                                            </p>
                                                        </div>
                                                    @endif

                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Availability Status</label>
                                                        <p class="mb-0 fs-6">
                                                            <span class="badge {{ $astrologer->availability_status == 'online' ? 'bg-success' : 'bg-secondary' }}">
                                                                {{ ucfirst($astrologer->availability_status) }}
                                                            </span>
                                                        </p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Verification Status</label>
                                                        <p class="mb-0 fs-6">
                                                            @if($astrologer->verified)
                                                                <span class="badge bg-success">Verified</span>
                                                            @else
                                                                <span class="badge bg-secondary">Not Verified</span>
                                                            @endif
                                                        </p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Total Sessions</label>
                                                        <p class="mb-0 fs-6 fw-bold">{{ $astrologer->total_sessions ?? 0 }}</p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Rating</label>
                                                        <p class="mb-0 fs-6">
                                                            <span class="fw-bold">{{ number_format($astrologer->rating, 1) }}</span>
                                                            <small class="text-warning">
                                                                @for($i = 1; $i <= 5; $i++)
                                                                    <i class="ri-star-fill {{ $i <= floor($astrologer->rating) ? '' : ($i == ceil($astrologer->rating) && !is_int($astrologer->rating) ? 'ri-star-half-fill' : 'ri-star-line') }}"></i>
                                                                @endfor
                                                            </small>
                                                        </p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Member Since</label>
                                                        <p class="mb-0 fs-6">
                                                            {{ $astrologer->created_at->format('M d, Y') }}
                                                        </p>
                                                    </div>
                                                    <div class="col-md-6 mb-3">
                                                        <label class="form-label text-muted small mb-1">Astrologer ID</label>
                                                        <p class="mb-0 fs-6">
                                                            <span class="badge bg-primary">#{{ $astrologer->id }}</span>
                                                        </p>
                                                    </div>
                                                    <div class="col-12 mb-3">
                                                        <label class="form-label text-muted small mb-1">Bio</label>
                                                        <p class="mb-0 fs-6">
                                                            @if($astrologer->bio)
                                                                {{ $astrologer->bio }}
                                                            @else
                                                                <span class="text-muted">No bio provided</span>
                                                            @endif
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Statistics & Performance -->
                                    <div class="col-12">
                                        <div class="card border-0 shadow-sm">
                                            <div class="card-header bg-transparent border-bottom-0 py-3">
                                                <h5 class="mb-0 text-primary">
                                                    <i class="ri-bar-chart-line me-2"></i> Performance Statistics
                                                </h5>
                                            </div>
                                            <div class="card-body">
                                                <div class="row">
                                                    <div class="col-md-3 col-6 text-center mb-3">
                                                        <div class="border rounded p-3">
                                                            <div class="text-primary mb-2">
                                                                <i class="ri-customer-service-line fs-2"></i>
                                                            </div>
                                                            <h4 class="fw-bold text-primary">{{ $astrologer->total_sessions ?? 0 }}</h4>
                                                            <small class="text-muted">Total Sessions</small>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3 col-6 text-center mb-3">
                                                        <div class="border rounded p-3">
                                                            <div class="text-success mb-2">
                                                                <i class="ri-star-line fs-2"></i>
                                                            </div>
                                                            <h4 class="fw-bold text-success">{{ number_format($astrologer->rating, 1) }}</h4>
                                                            <small class="text-muted">Average Rating</small>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3 col-6 text-center mb-3">
                                                        <div class="border rounded p-3">
                                                            <div class="text-info mb-2">
                                                                <i class="ri-briefcase-line fs-2"></i>
                                                            </div>
                                                            <h4 class="fw-bold text-info">{{ $astrologer->experience ?? 0 }}</h4>
                                                            <small class="text-muted">Years Experience</small>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3 col-6 text-center mb-3">
                                                        <div class="border rounded p-3">
                                                            <div class="text-warning mb-2">
                                                                <i class="ri-money-rupee-circle-line fs-2"></i>
                                                            </div>
                                                            <h4 class="fw-bold text-warning">₹{{ $astrologer->price_per_minute ?? 0 }}</h4>
                                                            <small class="text-muted">Price/Minute</small>
                                                        </div>
                                                    </div>
                                                    @if(($astrologer->commission_rate > 0))
                                                    <div class="col-md-3 col-6 text-center mb-3">
                                                        <div class="border rounded p-3">
                                                            <div class="text-danger mb-2">
                                                                <i class="ri-percent-line fs-2"></i>
                                                            </div>
                                                            <h4 class="fw-bold text-danger">
                                                                {{ rtrim(rtrim(number_format($astrologer->commission_rate, 2), '0'), '.') }}%
                                                            </h4>
                                                            <small class="text-muted">Platform Fee</small>
                                                        </div>
                                                    </div>
                                                    @endif
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Sessions Tab -->
                                 <!-- Sessions Tab -->
                                 <div class="tab-pane fade" id="sessions" role="tabpanel">
                                    <!-- ... (existing sessions tab content remains the same) ... -->
                                    <div class="d-flex justify-content-between align-items-center mb-4">
                                        <h5 class="mb-0">Live Sessions Created</h5>
                                        <span class="badge bg-primary fs-6">Total: {{ $sessions->count() }}</span>
                                    </div>
    
                                    @if($sessions->count() > 0)
                                        <div class="row">
                                            @foreach($sessions as $session)
                                                <div class="col-lg-6 mb-4">
                                                    <div class="card border-0 shadow-sm h-100">
                                                        <div class="card-header bg-transparent border-bottom-0 py-3">
                                                            <div class="d-flex justify-content-between align-items-center">
                                                                <h6 class="mb-0 text-primary">{{ $session->title }}</h6>
                                                                <span class="badge {{ $session->is_paid ? 'bg-success' : 'bg-secondary' }}">
                                                                    {{ $session->is_paid ? 'Paid' : 'Free' }}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div class="card-body">
                                                            <div class="mb-3">
                                                                <p class="text-muted mb-2">{{ $session->description }}</p>
                                                            </div>
                                                            
                                                            <div class="row">
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Type:</small>
                                                                    <p class="mb-0 fw-medium text-capitalize">{{ $session->type }}</p>
                                                                </div>
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Duration:</small>
                                                                    <p class="mb-0 fw-medium">{{ $session->duration }} mins</p>
                                                                </div>
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Price:</small>
                                                                    <p class="mb-0 fw-bold text-success">₹{{ number_format($session->price, 2) }}</p>
                                                                </div>
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Scheduled:</small>
                                                                    <p class="mb-0 fw-medium">
                                                                        {{ \Carbon\Carbon::parse($session->scheduled_at)->format('M d, Y h:i A') }}
                                                                    </p>
                                                                </div>
                                                            </div>
    
                                                            <!-- Zoom Meeting Details -->
                                                            @if($session->zoom_meeting_id)
                                                                <div class="border-top pt-3 mt-3">
                                                                    <h6 class="text-primary mb-2">Zoom Meeting Details</h6>
                                                                    <div class="row">
                                                                        <div class="col-12 mb-2">
                                                                            <small class="text-muted">Meeting ID:</small>
                                                                            <p class="mb-0 fw-medium">{{ $session->zoom_meeting_id }}</p>
                                                                        </div>
                                                                        @if($session->zoom_join_url)
                                                                            <div class="col-12 mb-2">
                                                                                <small class="text-muted">Join URL:</small>
                                                                                <p class="mb-0">
                                                                                    <a href="{{ $session->zoom_join_url }}" target="_blank" class="text-decoration-none">
                                                                                        <i class="ri-external-link-line me-1"></i> Join Meeting
                                                                                    </a>
                                                                                </p>
                                                                            </div>
                                                                        @endif
                                                                        @if($session->zoom_start_url)
                                                                            <div class="col-12">
                                                                                <small class="text-muted">Start URL:</small>
                                                                                <p class="mb-0">
                                                                                    <a href="{{ $session->zoom_start_url }}" target="_blank" class="text-decoration-none">
                                                                                        <i class="ri-play-circle-line me-1"></i> Start Meeting
                                                                                    </a>
                                                                                </p>
                                                                            </div>
                                                                        @endif
                                                                    </div>
                                                                </div>
                                                            @endif
    
                                                            <!-- Session Status -->
                                                            <div class="border-top pt-3 mt-3">
                                                                @php
                                                                    $now = now();
                                                                    $scheduled = \Carbon\Carbon::parse($session->scheduled_at);
                                                                    $sessionEnd = $scheduled->copy()->addMinutes($session->duration);
                                                                @endphp
                                                                
                                                                @if($now->lt($scheduled))
                                                                    <span class="badge bg-warning text-dark">
                                                                        <i class="ri-time-line me-1"></i> Upcoming
                                                                    </span>
                                                                    <small class="text-muted d-block mt-1">
                                                                        Starts in {{ $scheduled->diffForHumans() }}
                                                                    </small>
                                                                @elseif($now->between($scheduled, $sessionEnd))
                                                                    <span class="badge bg-success">
                                                                        <i class="ri-live-line me-1"></i> Live Now
                                                                    </span>
                                                                    <small class="text-muted d-block mt-1">
                                                                        Ends {{ $sessionEnd->diffForHumans() }}
                                                                    </small>
                                                                @else
                                                                    <span class="badge bg-secondary">
                                                                        <i class="ri-checkbox-circle-line me-1"></i> Completed
                                                                    </span>
                                                                    <small class="text-muted d-block mt-1">
                                                                        Ended {{ $sessionEnd->diffForHumans() }}
                                                                    </small>
                                                                @endif
                                                            </div>
                                                        </div>
                                                        <div class="card-footer bg-transparent border-top-0 py-3">
                                                            <small class="text-muted">
                                                                Created {{ $session->created_at->diffForHumans() }}
                                                            </small>
                                                        </div>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                    @else
                                        <div class="text-center py-5">
                                            <div class="mb-4">
                                                <i class="ri-live-line text-muted" style="font-size: 64px;"></i>
                                            </div>
                                            <h5 class="text-muted mb-3">No Live Sessions Created</h5>
                                            <p class="text-muted mb-4">This astrologer hasn't created any live sessions yet.</p>
                                        </div>
                                    @endif
                                </div>
    
                                <!-- Plans Tab -->
                                <div class="tab-pane fade" id="plans" role="tabpanel">
                                    <div class="d-flex justify-content-between align-items-center mb-4">
                                        <h5 class="mb-0">Subscription Plans Created</h5>
                                        <span class="badge bg-primary fs-6">Total: {{ $plans->count() }}</span>
                                    </div>
    
                                    @if($plans->count() > 0)
                                        <div class="row">
                                            @foreach($plans as $plan)
                                                <div class="col-lg-6 mb-4">
                                                    <div class="card border-0 shadow-sm h-100">
                                                        <div class="card-header bg-transparent border-bottom-0 py-3">
                                                            <div class="d-flex justify-content-between align-items-center">
                                                                <h6 class="mb-0 text-primary">{{ $plan->name }}</h6>
                                                                <span class="badge {{ $plan->is_active ? 'bg-success' : 'bg-secondary' }}">
                                                                    {{ $plan->is_active ? 'Active' : 'Inactive' }}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div class="card-body">
                                                            @if($plan->description)
                                                                <div class="mb-3">
                                                                    <p class="text-muted mb-2">{{ $plan->description }}</p>
                                                                </div>
                                                            @endif
                                                            
                                                            <div class="row">
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Price:</small>
                                                                    <p class="mb-0 fw-bold text-success">₹{{ number_format($plan->price, 2) }}</p>
                                                                </div>
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Duration:</small>
                                                                    <p class="mb-0 fw-medium">{{ $plan->duration_days }} days</p>
                                                                </div>
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Articles Limit:</small>
                                                                    <p class="mb-0 fw-medium">
                                                                        @if($plan->articles_limit)
                                                                            {{ $plan->articles_limit }}
                                                                        @else
                                                                            <span class="text-muted">Unlimited</span>
                                                                        @endif
                                                                    </p>
                                                                </div>
                                                                <div class="col-6 mb-2">
                                                                    <small class="text-muted">Webinars Limit:</small>
                                                                    <p class="mb-0 fw-medium">
                                                                        @if($plan->webinars_limit)
                                                                            {{ $plan->webinars_limit }}
                                                                        @else
                                                                            <span class="text-muted">Unlimited</span>
                                                                        @endif
                                                                    </p>
                                                                </div>
                                                            </div>
    
                                                            <!-- Plan Features -->
                                                            <div class="border-top pt-3 mt-3">
                                                                <h6 class="text-primary mb-2">Plan Features</h6>
                                                                <div class="row">
                                                                    <div class="col-12 mb-1">
                                                                        <i class="ri-calendar-line text-success me-2"></i>
                                                                        <small>Valid for {{ $plan->duration_days }} days</small>
                                                                    </div>
                                                                    <div class="col-12 mb-1">
                                                                        <i class="ri-article-line text-info me-2"></i>
                                                                        <small>
                                                                            @if($plan->articles_limit)
                                                                                {{ $plan->articles_limit }} articles
                                                                            @else
                                                                                Unlimited articles
                                                                            @endif
                                                                        </small>
                                                                    </div>
                                                                    <div class="col-12 mb-1">
                                                                        <i class="ri-video-line text-warning me-2"></i>
                                                                        <small>
                                                                            @if($plan->webinars_limit)
                                                                                {{ $plan->webinars_limit }} webinars
                                                                            @else
                                                                                Unlimited webinars
                                                                            @endif
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            </div>
    
                                                            <!-- Plan Status -->
                                                            <div class="border-top pt-3 mt-3">
                                                                <div class="d-flex justify-content-between align-items-center">
                                                                    <div>
                                                                        @if($plan->is_active)
                                                                            <span class="badge bg-success">
                                                                                <i class="ri-checkbox-circle-line me-1"></i> Active Plan
                                                                            </span>
                                                                        @else
                                                                            <span class="badge bg-secondary">
                                                                                <i class="ri-close-circle-line me-1"></i> Inactive Plan
                                                                            </span>
                                                                        @endif
                                                                    </div>
                                                                    <div class="text-end">
                                                                        <small class="text-muted">
                                                                            ₹{{ number_format($plan->price, 2) }} / {{ $plan->duration_days }} days
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="card-footer bg-transparent border-top-0 py-3">
                                                            <div class="d-flex justify-content-between align-items-center">
                                                                <small class="text-muted">
                                                                    Created {{ $plan->created_at->diffForHumans() }}
                                                                </small>
                                                                @if($plan->is_active)
                                                                    <span class="badge bg-success bg-opacity-10 text-success">
                                                                        <i class="ri-flashlight-line me-1"></i> Currently Active
                                                                    </span>
                                                                @endif
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            @endforeach
                                        </div>
                                    @else
                                        <div class="text-center py-5">
                                            <div class="mb-4">
                                                <i class="ri-price-tag-3-line text-muted" style="font-size: 64px;"></i>
                                            </div>
                                            <h5 class="text-muted mb-3">No Subscription Plans Created</h5>
                                            <p class="text-muted mb-4">This astrologer hasn't created any subscription plans yet.</p>
                                        </div>
                                    @endif
                                </div>

                            <!-- Payments Tab -->
                            <div class="tab-pane fade" id="payments" role="tabpanel">
                                <div class="d-flex justify-content-between align-items-center mb-4">
                                    <h5 class="mb-0">Payment History</h5>
                                    <div class="d-flex gap-2 align-items-center">
                                        <span class="badge bg-success fs-6">
                                            Paid: ₹{{ number_format($payments->where('status', 'paid')->sum(fn($p) => $p['net_amount']), 2) }}
                                        </span>
                                        <span class="badge bg-warning text-dark fs-6">
                                            Pending: ₹{{ number_format($payments->where('status', 'pending')->sum(fn($p) => $p['net_amount']), 2) }}
                                        </span>
                                        <span class="badge bg-primary fs-6">
                                            Total: {{ $payments->count() }}
                                        </span>
                                    </div>
                                    
                                </div>

                                <!-- Payment Summary Cards -->
                                <div class="row mb-4">
                                    <div class="col-md-3 col-6 mb-3">
                                        <div class="card border-0 bg-success bg-opacity-10">
                                            <div class="card-body text-center p-3">
                                                <div class="text-success mb-2"><i class="ri-checkbox-circle-line fs-2"></i></div>
                                                <h4 class="fw-bold text-success">
                                                    ₹{{ number_format($payments->where('status', 'paid')->sum(fn($p) => $p['net_amount']), 2) }}
                                                </h4>
                                                <small class="text-muted">Total Paid</small>
                                            </div>
                                        </div>
                                    </div>
                                
                                    <!-- Pending Payment -->
                                    <div class="col-md-3 col-6 mb-3">
                                        <div class="card border-0 bg-warning bg-opacity-10">
                                            <div class="card-body text-center p-3">
                                                <div class="text-warning mb-2"><i class="ri-time-line fs-2"></i></div>
                                                <h4 class="fw-bold text-warning">
                                                    ₹{{ number_format($payments->where('status', 'pending')->sum(fn($p) => $p['net_amount']), 2) }}
                                                </h4>
                                                <small class="text-muted">Pending Payment</small>
                                            </div>
                                        </div>
                                    </div>
                                
                                    <!-- Total Earnings (gross) -->
                                    <div class="col-md-3 col-6 mb-3">
                                        <div class="card border-0 bg-info bg-opacity-10">
                                            <div class="card-body text-center p-3">
                                                <div class="text-info mb-2"><i class="ri-money-rupee-circle-line fs-2"></i></div>
                                                <h4 class="fw-bold text-info">
                                                    ₹{{ number_format($payments->sum(fn($p) => $p['gross_amount']), 2) }}
                                                </h4>
                                                <small class="text-muted">Total Earnings</small>
                                            </div>
                                        </div>
                                    </div>
                                
                                    <!-- Platform Commission -->
                                    <div class="col-md-3 col-6 mb-3">
                                        <div class="card border-0 bg-danger bg-opacity-10">
                                            <div class="card-body text-center p-3">
                                                <div class="text-danger mb-2"><i class="ri-percent-line fs-2"></i></div>
                                                <h4 class="fw-bold text-danger">
                                                    @if($payments->sum(fn($p) => $p['gross_amount']) > 0)
                                                        ₹{{ number_format(($payments->sum(fn($p) => $p['platform_fee'])), 2) }}
                                                    @else
                                                        ₹0.00
                                                    @endif
                                                </h4>
                                                <small class="text-muted">Platform Commission</small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                

                                @if($payments->count() > 0)
                                    <div class="card border-0 shadow-sm">
                                        <div class="card-body p-0">
                                            <div class="table-responsive">
                                                <table id="paymentsTable" class="table table-hover table-striped table-bordered w-100">
                                                    <thead class="bg-light">
                                                        <tr>
                                                            <th>Payment ID</th>
                                                            <th class="text-end">Amount</th>
                                                            <th>Commission</th>
                                                            <th>Net Amount</th>
                                                            <th>Status</th>
                                                            <th>Date</th>
                                                            <th class="text-center">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody></tbody>
                                                </table>

                                                <div class="modal fade" id="paymentModal" tabindex="-1">
                                                    <div class="modal-dialog modal-lg">
                                                        <div class="modal-content">
                                                            <div class="modal-header">
                                                                <h5 class="modal-title">Payment Details</h5>
                                                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                                            </div>
                                                            <div class="modal-body" id="paymentModalBody">    
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>    
                                        </div>
                                    </div>
                                @else
                                    <div class="text-center py-5">
                                        <div class="mb-4">
                                            <i class="ri-money-dollar-circle-line text-muted" style="font-size: 64px;"></i>
                                        </div>
                                        <h5 class="text-muted mb-3">No Payment Records Found</h5>
                                        <p class="text-muted mb-4">This astrologer doesn't have any payment records yet.</p>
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

<style>
.star-rating {
    display: inline-flex;
}
.star-rating i {
    font-size: 16px;
}
.nav-tabs .nav-link {
    border: none;
    padding: 12px 20px;
    font-weight: 500;
    color: #6c757d;
}
.nav-tabs .nav-link.active {
    color: #0d6efd;
    border-bottom: 2px solid #0d6efd;
    background: transparent;
}
.table th {
    font-weight: 600;
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}
</style>
@endsection

@push('scripts')
<script>
  function markAsPaid(paymentId) {
    if (!confirm('Are you sure you want to mark this payment as paid?')) return;

    $.ajax({
        url: '/payouts/' + paymentId + '/mark-paid',
        type: 'POST',
        data: {
            _token: '{{ csrf_token() }}'
        },
        success: function (res) {
            if (res.success) {
                let table = $('#paymentsTable').DataTable();
                let $btn = $('button[onclick="markAsPaid(' + paymentId + ')"]');
                let $row = $btn.closest('tr');

                let statusCell = $row.find('td').eq(4); 
                statusCell.html(res.status_html);

                $btn.remove();

                feather.replace();
            }
        },
        error: function () {
            alert('Something went wrong.');
        }
    });
}


    $(document).ready(function () {
        $('#paymentsTable').DataTable({
            processing: true,
            serverSide: true,
            ajax: "{{ route('payments.data') }}",
            responsive: true,
            columns: [
                { data: 'payment_id', name: 'id' },
                { data: 'amount', name: 'gross_amount', className: 'text-end' },
                { data: 'commission', name: 'platform_fee' },
                { data: 'net_amount', name: 'net_amount' },
                { data: 'status', name: 'status' },
                { data: 'date', name: 'created_at' },
                { data: 'actions', orderable: false, searchable: false, className: 'text-center' },
            ],
            drawCallback: function(settings) {
            feather.replace(); }
        });
    });

    $(document).on('click', '.view-payment', function() {
        let paymentId = $(this).data('id');

        $('#paymentModalBody').html('Loading...');
        $('#paymentModal').modal('show');

        $.get(`/admin/payouts/${paymentId}`, function(data) {
            $('#paymentModalBody').html(data);
            feather.replace(); 
        });
    });


</script>

<script>
    $(document).on('click', '.view-payment', function() {
        const id = $(this).data('id');
    
        $('#paymentModalBody').html('<p class="text-muted text-center">Loading...</p>');
        $('#paymentModal').modal('show');
    
        $.ajax({
            url: '/payouts/details/' + id,
            type: 'GET',
            success: function(data) {
                let html = `
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <h6>Payment ID</h6>
                            <p>#${data.id}</p>
                        </div>
                        <div class="col-md-6 mb-3">
                            <h6>Date</h6>
                            <p>${data.created_at}</p>
                        </div>
                        <div class="col-md-6 mb-3">
                            <h6>Astrologer</h6>
                            <p>${data.astrologer_name}</p>
                        </div>
                        <div class="col-md-6 mb-3">
                            <h6>Gross Amount</h6>
                            <p>₹${data.gross_amount}</p>
                        </div>
                        <div class="col-md-6 mb-3">
                            <h6>Platform Fee</h6>
                            <p>₹${data.platform_fee} (${data.commission_rate}%)</p>
                        </div>
                        <div class="col-md-6 mb-3">
                            <h6>Net Amount</h6>
                            <p>₹${data.net_amount}</p>
                        </div>
                        <div class="col-md-12 mb-3">
                            <h6>Status</h6>
                            <span class="badge ${data.status === 'Paid' ? 'bg-success' : 'bg-warning text-dark'}">${data.status}</span>
                        </div>
                    </div>
                `;
    
                $('#paymentModalBody').html(html);
            },
            error: function() {
                $('#paymentModalBody').html('<p class="text-danger text-center">Failed to load payment details.</p>');
            }
        });
    });
    </script>
    
@endpush