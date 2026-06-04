@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Create Customer</h3>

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
                        <span class="text-secondary">Create Customer</span>
                    </li>
                </ol>
            </nav>
        </div>

        <div class="row">
            <div class="col-12">
                <div class="card bg-white rounded-10 border border-white mb-4">
                    <div class="card-body p-3">
                        <h4 class="card-title mb-4">New Customer Details</h4>

                        <form action="{{ route('customer.store') }}" method="POST" enctype="multipart/form-data">
                            @csrf
                            <div class="row">
                                <!-- Name -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Name</label>
                                    <div class="form-floating">
                                        <input type="text" name="name" id="name" class="form-control" value="{{ old('name') }}" placeholder="Enter Name">
                                        <label for="name">Enter Name</label>
                                    </div>
                                </div>

                                <!-- Phone -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Phone</label>
                                    <div class="form-floating">
                                        <input type="text" name="phone" id="phone" class="form-control" value="{{ old('phone') }}" placeholder="Enter Phone">
                                        <label for="phone">Enter Phone</label>
                                    </div>
                                </div>

                                <!-- Gender -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Gender</label>
                                    <div class="form-floating">
                                        <select name="gender" id="gender" class="form-select form-control">
                                            <option value="">Select Gender</option>
                                            <option value="male" {{ old('gender') == 'male' ? 'selected' : '' }}>Male</option>
                                            <option value="female" {{ old('gender') == 'female' ? 'selected' : '' }}>Female</option>
                                            <option value="other" {{ old('gender') == 'other' ? 'selected' : '' }}>Other</option>
                                        </select>
                                        <label for="gender">Select Gender</label>
                                    </div>
                                </div>

                                <!-- Date of Birth -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Date of Birth</label>
                                    <div class="form-floating">
                                        <input type="date" name="date_of_birth" id="date_of_birth" class="form-control" value="{{ old('date_of_birth') }}">
                                        <label for="date_of_birth">Select Date of Birth</label>
                                    </div>
                                </div>

                                <!-- Birth Time -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Birth Time</label>
                                    <div class="form-floating">
                                        <input type="time" name="birth_time" id="birth_time" class="form-control" value="{{ old('birth_time') }}">
                                        <label for="birth_time">Select Birth Time</label>
                                    </div>
                                </div>

                                <!-- Birth Place -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Birth Place</label>
                                    <div class="form-floating">
                                        <input type="text" name="birth_place" id="birth_place" class="form-control" value="{{ old('birth_place') }}" placeholder="Enter Birth Place">
                                        <label for="birth_place">Enter Birth Place</label>
                                    </div>
                                </div>

                                <!-- Profile Image -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Profile Image</label>
                                    <input type="file" name="profile_image" id="profile_image" class="form-control" accept="image/*">
                                </div>

                                <!-- Left Palm Image -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Left Palm Image</label>
                                    <input type="file" name="palm_left" id="palm_left" class="form-control" accept="image/*">
                                </div>

                                <!-- Right Palm Image -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Right Palm Image</label>
                                    <input type="file" name="palm_right" id="palm_right" class="form-control" accept="image/*">
                                </div>

                                <!-- Marital Status -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Marital Status</label>
                                    <div class="form-floating">
                                        <select name="marital_status" id="marital_status" class="form-select form-control">
                                            <option value="">Select Status</option>
                                            <option value="single" {{ old('marital_status') == 'single' ? 'selected' : '' }}>Single</option>
                                            <option value="married" {{ old('marital_status') == 'married' ? 'selected' : '' }}>Married</option>
                                            <option value="divorced" {{ old('marital_status') == 'divorced' ? 'selected' : '' }}>Divorced</option>
                                            <option value="widowed" {{ old('marital_status') == 'widowed' ? 'selected' : '' }}>Widowed</option>
                                        </select>
                                        <label for="marital_status">Select Marital Status</label>
                                    </div>
                                </div>

                                <div class="col-12">
                                    <div class="d-flex gap-2 mt-2">
                                        <button type="submit" class="btn btn-primary fw-normal text-white">Create Customer</button>
                                        <a href="{{ route('customer.index') }}" class="btn btn-danger fw-normal text-white">Cancel</a>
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
