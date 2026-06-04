@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Edit Customer</h3>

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
                        <span class="text-secondary">Edit Customer</span>
                    </li>
                </ol>
            </nav>
        </div>

        <div class="row">
            <div class="col-12">
                <div class="card bg-white rounded-10 border border-white mb-4">
                    <div class="card-body p-3">
                        <h4 class="card-title mb-4">Edit Customer Details</h4>

                        <form action="{{ route('customer.update', $customer->id) }}" method="POST" enctype="multipart/form-data">
                            @csrf
                            @method('PUT')

                            <div class="row">
                                <!-- Name -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Name</label>
                                    <div class="form-floating">
                                        <input type="text" name="name" class="form-control" value="{{ old('name', $customer->user->name) }}" placeholder="Enter Name">
                                        <label>Name</label>
                                    </div>
                                </div>

                                <!-- Phone -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Phone</label>
                                    <div class="form-floating">
                                        <input type="text" name="phone" class="form-control" value="{{ old('phone', $customer->user->phone) }}" placeholder="Enter Phone">
                                        <label>Phone</label>
                                    </div>
                                </div>

                                <!-- Gender -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Gender</label>
                                    <div class="form-floating">
                                        <select name="gender" class="form-select form-control">
                                            <option value="">Select Gender</option>
                                            <option value="male" {{ old('gender', $customer->gender) == 'male' ? 'selected' : '' }}>Male</option>
                                            <option value="female" {{ old('gender', $customer->gender) == 'female' ? 'selected' : '' }}>Female</option>
                                            <option value="other" {{ old('gender', $customer->gender) == 'other' ? 'selected' : '' }}>Other</option>
                                        </select>
                                        <label>Gender</label>
                                    </div>
                                </div>

                                <!-- Date of Birth -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Date of Birth</label>
                                    <div class="form-floating">
                                        <input type="date" name="date_of_birth" class="form-control" value="{{ old('date_of_birth', $customer->date_of_birth) }}">
                                        <label>Date of Birth</label>
                                    </div>
                                </div>

                                <!-- Birth Time -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Birth Time</label>
                                    <div class="form-floating">
                                        <input type="time" name="birth_time" class="form-control" value="{{ old('birth_time', $customer->birth_time) }}">
                                        <label>Birth Time</label>
                                    </div>
                                </div>

                                <!-- Birth Place -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Birth Place</label>
                                    <div class="form-floating">
                                        <input type="text" name="birth_place" class="form-control" value="{{ old('birth_place', $customer->birth_place) }}" placeholder="Enter Birth Place">
                                        <label>Birth Place</label>
                                    </div>
                                </div>

                                <!-- Profile Image -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Profile Image</label>
                                    <input type="file" name="image" class="form-control" accept="image/*">
                                    @if($customer->user->image)
                                        <img src="{{ asset('storage/'.$customer->user->image) }}" alt="Profile Image" class="mt-2" width="80">
                                    @endif
                                </div>

                                <!-- Left Palm Image -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Left Palm Image</label>
                                    <input type="file" name="palm_left" class="form-control" accept="image/*">
                                    @if($customer->palm_left)
                                        <img src="{{ asset('storage/'.$customer->palm_left) }}" alt="Left Palm" class="mt-2" width="80">
                                    @endif
                                </div>

                                <!-- Right Palm Image -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Right Palm Image</label>
                                    <input type="file" name="palm_right" class="form-control" accept="image/*">
                                    @if($customer->palm_right)
                                        <img src="{{ asset('storage/'.$customer->palm_right) }}" alt="Right Palm" class="mt-2" width="80">
                                    @endif
                                </div>

                                <!-- Marital Status -->
                                <div class="col-lg-6 mb-20">
                                    <label class="label fs-16 mb-2">Marital Status</label>
                                    <div class="form-floating">
                                        <select name="marital_status" class="form-select form-control">
                                            <option value="">Select Status</option>
                                            <option value="single" {{ old('marital_status', $customer->marital_status) == 'single' ? 'selected' : '' }}>Single</option>
                                            <option value="married" {{ old('marital_status', $customer->marital_status) == 'married' ? 'selected' : '' }}>Married</option>
                                            <option value="divorced" {{ old('marital_status', $customer->marital_status) == 'divorced' ? 'selected' : '' }}>Divorced</option>
                                            <option value="widowed" {{ old('marital_status', $customer->marital_status) == 'widowed' ? 'selected' : '' }}>Widowed</option>
                                        </select>
                                        <label>Marital Status</label>
                                    </div>
                                </div>

                                <div class="col-12">
                                    <div class="d-flex gap-2 mt-2">
                                        <button type="submit" class="btn btn-primary fw-normal text-white">Update Customer</button>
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
