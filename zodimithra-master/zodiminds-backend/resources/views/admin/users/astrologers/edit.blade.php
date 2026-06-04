@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Edit Astrologer</h3>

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
                        <span class="text-secondary">Edit Astrologer</span>
                    </li>
                </ol>
            </nav>
        </div>

        <div class="row">
            <div class="col-12">
                <div class="card bg-white rounded-10 border border-white mb-4">
                    <div class="card-body p-4">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h4 class="card-title mb-0 text-primary">
                                <i class="ri-user-settings-line me-2"></i> Edit Astrologer Details
                            </h4>
                            <div class="d-flex gap-2">
                                <a href="{{ route('astrologer.show', $astrologer->id) }}" class="btn btn-outline-info fw-normal">
                                    <i class="ri-eye-line me-1"></i> View Details
                                </a>
                                <a href="{{ route('astrologer.index') }}" class="btn btn-outline-secondary fw-normal">
                                    <i class="ri-arrow-left-line me-1"></i> Back to List
                                </a>
                            </div>
                        </div>

                        <form action="{{ route('astrologer.update', $astrologer->id) }}" method="POST" enctype="multipart/form-data">
                            @csrf
                            @method('PUT')
                            
                            <div class="row">
                                <!-- Basic Information Section -->
                                <div class="col-12 mb-4">
                                    <div class="card border-0 bg-light-subtle">
                                        <div class="card-header bg-transparent border-bottom-0 py-3">
                                            <h6 class="mb-0 text-primary">
                                                <i class="ri-user-line me-2"></i> Basic Information
                                            </h6>
                                        </div>
                                        <div class="card-body">
                                            <div class="row">
                                                <!-- Name -->
                                                <div class="col-lg-6 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Full Name <span class="text-danger">*</span></label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-primary text-white">
                                                            <i class="ri-user-3-line"></i>
                                                        </span>
                                                        <input type="text" name="name" id="name" 
                                                            value="{{ old('name', $astrologer->user->name) }}" 
                                                            class="form-control" placeholder="Enter full name" required>
                                                    </div>
                                                    @error('name')
                                                        <div class="text-danger small mt-1">{{ $message }}</div>
                                                    @enderror
                                                </div>

                                                <!-- Profile Image -->
                                                <div class="col-lg-6 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Profile Image</label>
                                                    <div class="d-flex align-items-start gap-3">
                                                        <div class="flex-shrink-0">
                                                            @if($astrologer->user->image)
                                                                <img src="{{ asset('storage/'.$astrologer->user->image) }}" 
                                                                     alt="Profile Image" 
                                                                     class="rounded-circle border" 
                                                                     width="80" height="80" style="object-fit: cover;">
                                                            @else
                                                                <div class="rounded-circle bg-light d-flex align-items-center justify-content-center" 
                                                                     style="width: 80px; height: 80px;">
                                                                    <i class="ri-user-line text-muted" style="font-size: 24px;"></i>
                                                                </div>
                                                            @endif
                                                        </div>
                                                        <div class="flex-grow-1">
                                                            <input type="file" name="image" id="image" 
                                                                   class="form-control" accept="image/*">
                                                            <small class="text-muted">Recommended: 400x400px, max 2MB</small>
                                                        </div>
                                                    </div>
                                                </div>

                                                <!-- Bio -->
                                                <div class="col-12 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Bio</label>
                                                    <textarea name="bio" id="bio" class="form-control" 
                                                        placeholder="Write a brief description about the astrologer..." 
                                                        rows="4">{{ old('bio', $astrologer->bio) }}</textarea>
                                                    <div class="form-text">A short description that will be displayed on the astrologer's profile.</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Professional Details Section -->
                                <div class="col-12 mb-4">
                                    <div class="card border-0 bg-light-subtle">
                                        <div class="card-header bg-transparent border-bottom-0 py-3">
                                            <h6 class="mb-0 text-primary">
                                                <i class="ri-briefcase-line me-2"></i> Professional Details
                                            </h6>
                                        </div>
                                        <div class="card-body">
                                            <div class="row">
                                                <!-- Experience -->
                                                <div class="col-lg-4 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Experience (Years)</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-info text-white">
                                                            <i class="ri-calendar-line"></i>
                                                        </span>
                                                        <input type="number" name="experience" id="experience" 
                                                            value="{{ old('experience', $astrologer->experience) }}" 
                                                            class="form-control" placeholder="e.g., 5" min="0" max="50">
                                                    </div>
                                                </div>

                                                <!-- Rating -->
                                                <div class="col-lg-4 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Rating</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-warning text-dark">
                                                            <i class="ri-star-line"></i>
                                                        </span>
                                                        <input type="number" step="0.1" name="rating" id="rating" 
                                                            value="{{ old('rating', $astrologer->rating) }}" 
                                                            class="form-control" placeholder="0.0 - 5.0" min="0" max="5">
                                                    </div>
                                                    <div class="form-text">Rating from 0.0 to 5.0</div>
                                                </div>

                                                <!-- Total Sessions -->
                                                <div class="col-lg-4 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Total Sessions</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-success text-white">
                                                            <i class="ri-customer-service-line"></i>
                                                        </span>
                                                        <input type="number" name="total_sessions" id="total_sessions" 
                                                            value="{{ old('total_sessions', $astrologer->total_sessions) }}" 
                                                            class="form-control" placeholder="Total sessions" min="0">
                                                    </div>
                                                </div>

                                                <!-- Specialization -->
                                                <div class="col-12 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Specializations</label>
                                                    <select class="form-select form-control" name="specialization[]" id="specialization" multiple>
                                                        @foreach($specializations as $specialization)
                                                            <option value="{{ $specialization->id }}"
                                                                {{ in_array($specialization->id, old('specialization', $astrologer->specializations->pluck('id')->toArray())) ? 'selected' : '' }}>
                                                                {{ $specialization->name }}
                                                            </option>
                                                        @endforeach
                                                    </select>
                                                    <div class="form-text">Hold Ctrl/Cmd to select multiple specializations</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Pricing & Commission Section -->
                                <div class="col-12 mb-4">
                                    <div class="card border-0 bg-light-subtle">
                                        <div class="card-header bg-transparent border-bottom-0 py-3">
                                            <h6 class="mb-0 text-primary">
                                                <i class="ri-money-rupee-circle-line me-2"></i> Pricing & Commission
                                            </h6>
                                        </div>
                                        <div class="card-body">
                                            <div class="row">
                                                <!-- Price per Minute -->
                                                <div class="col-lg-6 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Price Per Minute (₹)</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-success text-white">
                                                            <i class="ri-money-rupee-circle-line"></i>
                                                        </span>
                                                        <input type="number" step="0.01" name="price_per_minute" id="price_per_minute" 
                                                            value="{{ old('price_per_minute', $astrologer->price_per_minute) }}" 
                                                            class="form-control" placeholder="0.00" min="0">
                                                        <span class="input-group-text">/minute</span>
                                                    </div>
                                                    <div class="form-text">Charges per minute for consultations</div>
                                                </div>

                                                <!-- Commission Rate -->
                                                <div class="col-lg-6 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Commission Rate (%)</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-danger text-white">
                                                            <i class="ri-percent-line"></i>
                                                        </span>
                                                        <input type="number" step="0.01" name="commission_rate" id="commission_rate" 
                                                            value="{{ old('commission_rate', $astrologer->commission_rate) }}" 
                                                            class="form-control" placeholder="0.00" min="0" max="100">
                                                        <span class="input-group-text">%</span>
                                                    </div>
                                                    <div class="form-text">Platform commission percentage</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Status & Availability Section -->
                                <div class="col-12 mb-4">
                                    <div class="card border-0 bg-light-subtle">
                                        <div class="card-header bg-transparent border-bottom-0 py-3">
                                            <h6 class="mb-0 text-primary">
                                                <i class="ri-shield-check-line me-2"></i> Status & Availability
                                            </h6>
                                        </div>
                                        <div class="card-body">
                                            <div class="row">
                                                <!-- Verified Status -->
                                                <div class="col-lg-6 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Verification Status</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-primary text-white">
                                                            <i class="ri-shield-check-line"></i>
                                                        </span>
                                                        <select name="verified" id="verified" class="form-select">
                                                            <option value="1" {{ $astrologer->verified ? 'selected' : '' }}>Verified</option>
                                                            <option value="0" {{ !$astrologer->verified ? 'selected' : '' }}>Not Verified</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <!-- Availability Status -->
                                                <div class="col-lg-6 mb-3">
                                                    <label class="form-label fw-medium text-dark mb-2">Availability Status</label>
                                                    <div class="input-group">
                                                        <span class="input-group-text bg-success text-white">
                                                            <i class="ri-radar-line"></i>
                                                        </span>
                                                        <select name="availability_status" id="availability_status" class="form-select">
                                                            <option value="online" {{ $astrologer->availability_status == 'online' ? 'selected' : '' }}>Online</option>
                                                            <option value="offline" {{ $astrologer->availability_status == 'offline' ? 'selected' : '' }}>Offline</option>
                                                            <option value="busy" {{ $astrologer->availability_status == 'busy' ? 'selected' : '' }}>Busy</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Action Buttons -->
                                <div class="col-12">
                                    <div class="card border-0 bg-light-subtle">
                                        <div class="card-body text-center py-4">
                                            <div class="d-flex justify-content-center gap-3 flex-wrap">
                                                <button type="submit" class="btn btn-primary btn-lg fw-medium px-4">
                                                    <i class="ri-check-line me-2"></i> Update Astrologer
                                                </button>
                                                <a href="{{ route('astrologer.index') }}" class="btn btn-outline-secondary btn-lg fw-medium px-4">
                                                    <i class="ri-close-line me-2"></i> Cancel
                                                </a>
                                                <a href="{{ route('astrologer.show', $astrologer->id) }}" class="btn btn-outline-info btn-lg fw-medium px-4">
                                                    <i class="ri-eye-line me-2"></i> Preview
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

@push('styles')
<link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />
<style>
.select2-container--default .select2-selection--multiple {
    border: 1px solid #dee2e6;
    border-radius: 0.375rem;
    min-height: 48px;
    padding: 4px;
}

.select2-container--default .select2-selection--multiple .select2-selection__choice {
    background: #0d6efd;
    border: 1px solid #0d6efd;
    color: white;
    border-radius: 0.25rem;
}

.select2-container--default .select2-selection--multiple .select2-selection__choice__remove {
    color: white;
    margin-right: 4px;
}

.form-control:focus, .form-select:focus, .select2-container--default .select2-selection--multiple:focus {
    border-color: #0d6efd;
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
}

.card.bg-light-subtle {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.input-group-text {
    border-radius: 0.375rem 0 0 0.375rem;
}

.form-control, .form-select {
    border-radius: 0.375rem;
}
</style>
@endpush

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
<script>
    $(document).ready(function() {
        $('#specialization').select2({
            placeholder: "Select specializations...",
            allowClear: true,
            width: '100%'
        });

        // Image preview
        $('#image').on('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    // You can add image preview functionality here if needed
                    console.log('Image selected:', file.name);
                }
                reader.readAsDataURL(file);
            }
        });

        // Form validation enhancement
        $('form').on('submit', function() {
            $('button[type="submit"]').prop('disabled', true).html('<i class="ri-loader-4-line me-2"></i> Updating...');
        });
    });
</script>
@endpush