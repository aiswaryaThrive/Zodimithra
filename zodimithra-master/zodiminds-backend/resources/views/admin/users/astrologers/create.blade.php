@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Create Astrologer</h3>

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
                        <span class="text-secondary">Create Astrologer</span>
                    </li>
                </ol>
            </nav>
        </div>

        <div class="row">
            <div class="col-12">
                <div class="card bg-white rounded-10 border border-white mb-4">
                    <div class="card-body p-3">
                        <h4 class="card-title mb-4">New Astrologer Details</h4>

                        <form action="{{ route('astrologer.store') }}" method="POST" enctype="multipart/form-data">
                            @csrf
                            <div class="row">
                                <!-- Name -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Name</label>
                                        <div class="form-floating">
                                            <input type="text" name="name" id="name" 
                                                value="{{ old('name') }}" 
                                                class="form-control" placeholder="Enter Name">
                                            <label for="name">Enter Name</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Phone</label>
                                        <div class="form-floating">
                                            <input type="number" name="phone" id="phone" 
                                                value="{{ old('phone') }}" 
                                                class="form-control" placeholder="Enter Phone" maxlength="10">
                                            <label for="phone">Enter Phone</label>
                                        </div>
                                    </div>
                                </div>
                                

                                <!-- Experience -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Experience</label>
                                        <div class="form-floating">
                                            <input type="number" name="experience" id="experience" 
                                                value="{{ old('experience') }}" 
                                                class="form-control" placeholder="Enter Experience" >
                                            <label for="experience">Enter Experience</label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Rating -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Rating</label>
                                        <div class="form-floating">
                                            <input type="number" step="0.01" name="rating" id="rating" 
                                                value="{{ old('rating') }}" 
                                                class="form-control" placeholder="Enter Rating">
                                            <label for="rating">Enter Rating</label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Price per Minute -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Price Per Minute</label>
                                        <div class="form-floating">
                                            <input type="number" step="0.01" name="price_per_minute" id="price_per_minute" 
                                                value="{{ old('price_per_minute') }}" 
                                                class="form-control" placeholder="Enter Price Per Minute">
                                            <label for="price_per_minute">Enter Price Per Minute</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Specialization</label>
                                        <div class="form-floating">
                                            <select class="form-select form-control" name="specialization[]" id="specialization" multiple>
                                                @foreach($specializations as $specialization)
                                                    <option value="{{ $specialization->id }}">{{ $specialization->name }}</option>
                                                @endforeach
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                

                                <!-- Total Sessions -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Total Sessions</label>
                                        <div class="form-floating">
                                            <input type="number" name="total_sessions" id="total_sessions" 
                                                value="{{ old('total_sessions') }}" 
                                                class="form-control" placeholder="Enter Total Sessions">
                                            <label for="total_sessions">Enter Total Sessions</label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Verified -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Verified</label>
                                        <div class="form-floating">
                                            <select name="verified" id="verified" class="form-select form-control">
                                                <option value="0" {{ old('verified') == null || old('verified') == '0' ? 'selected' : '' }}>No</option>
                                                <option value="1" {{ old('verified') == '1' ? 'selected' : '' }}>Yes</option>
                                            </select>
                                            <label for="verified">Select Verification Status</label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Availability -->
                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Availability Status</label>
                                        <div class="form-floating">
                                            <select name="availability_status" id="availability_status" class="form-select form-control">
                                                <option value="online" {{ old('availability_status') == 'online' ? 'selected' : '' }}>Online</option>
                                                <option value="offline" {{ old('availability_status') == 'offline' ? 'selected' : '' }}>Offline</option>
                                                <option value="busy" {{ old('availability_status') == 'busy' ? 'selected' : '' }}>Busy</option>
                                            </select>
                                            <label for="availability_status">Select Availability Status</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-lg-6">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Profile Image</label>
                                        <div class="form-floating">
                                            <input type="file" name="image" id="image" class="form-control" accept="image/*">
                                            <label for="image">Upload Profile Image</label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Bio -->
                                <div class="col-12">
                                    <div class="mb-20">
                                        <label class="label fs-16 mb-2">Bio</label>
                                        <div class="form-floating">
                                            <textarea name="bio" id="bio" class="form-control" 
                                                placeholder="Enter Bio" style="height: 120px">{{ old('bio') }}</textarea>
                                            <label for="bio">Enter Bio</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12">
                                    <div class="d-flex gap-2 mt-2">
                                        <button type="submit" class="btn btn-primary fw-normal text-white">Create Astrologer</button>
                                        <a href="{{ route('astrologer.index') }}" class="btn btn-danger fw-normal text-white">Cancel</a>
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
@push('scripts')
<script>
    $(document).ready(function() {
        $('#specialization').select2({
            placeholder: "Choose Specializations",
            allowClear: true
        });
    });
</script>
@endpush