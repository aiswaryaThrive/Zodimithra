@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Service Management</h3>
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb align-items-center mb-0 lh-1">
                    <li class="breadcrumb-item">
                        <a href="{{ route('dashboard') }}" class="d-flex align-items-center text-decoration-none">
                            <i class="ri-home-8-line fs-15 text-primary me-1"></i>
                            <span class="text-body fs-14 hover">Dashboard</span>
                        </a>
                    </li>
                    <li class="breadcrumb-item active" aria-current="page">
                        <span class="text-secondary">Services</span>
                    </li>
                </ol>
            </nav>
        </div>

        <!-- Stats -->
        <div class="row mb-4">
            <div class="col-xl-4 col-md-6 mb-3">
                <div class="card border-0 bg-primary bg-opacity-10">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <h4 class="fw-bold text-primary mb-0">{{ $totalServices ?? '' }}</h4>
                            <span class="text-muted">Total Services</span>
                        </div>
                        <i class="ri-briefcase-line fs-2 text-primary"></i>
                    </div>
                </div>
            </div>
            <div class="col-xl-4 col-md-6 mb-3">
                <div class="card border-0 bg-success bg-opacity-10">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <h4 class="fw-bold text-success mb-0">{{ $activeServices ?? ''}}</h4>
                            <span class="text-muted">Active</span>
                        </div>
                        <i class="ri-checkbox-circle-line fs-2 text-success"></i>
                    </div>
                </div>
            </div>
            <div class="col-xl-4 col-md-6 mb-3">
                <div class="card border-0 bg-warning bg-opacity-10">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <h4 class="fw-bold text-warning mb-0">{{ $inactiveServices ?? ''}}</h4>
                            <span class="text-muted">Inactive</span>
                        </div>
                        <i class="ri-indeterminate-circle-line fs-2 text-warning"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Services Table -->
        <div class="card bg-white rounded-10 border-0 shadow-sm">
            <div class="card-body p-0">
                <div class="d-flex justify-content-between align-items-center p-4">
                    <h4 class="card-title mb-0">All Services</h4>
                    <button class="btn btn-primary text-white" data-bs-toggle="modal" data-bs-target="#createServiceModal">
                        <i class="ri-add-line me-1"></i> Add New Service
                    </button>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover mb-0">
                        <thead class="bg-light">
                            <tr>
                                <th class="ps-4">Service</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th class="text-end pe-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @forelse($services as $service)
                            <tr>
                                <td class="ps-4">
                                    <div class="d-flex align-items-center">
                                        @if($service->image)
                                            <img src="{{ asset('storage/'.$service->image) }}" alt="{{ $service->name }}" class="rounded-circle me-3" width="40" height="40" style="object-fit:cover;">
                                        @else
                                            <div class="rounded-circle bg-light d-flex align-items-center justify-content-center me-3" style="width:40px; height:40px;">
                                                <i class="ri-briefcase-line text-muted"></i>
                                            </div>
                                        @endif
                                        <div>
                                            <h6 class="mb-0 fw-medium">{{ $service->name }}</h6>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <p class="mb-0 text-muted small line-clamp-2">
                                        {{ $service->description ?: 'No description' }}
                                    </p>
                                </td>
                                <td>
                                    <span class="badge {{ $service->is_active ? 'bg-success' : 'bg-secondary' }}">
                                        {{ $service->is_active ? 'Active' : 'Inactive' }}
                                    </span>
                                </td>
                                <td><small class="text-muted">{{ $service->created_at->format('M d, Y') }}</small></td>
                                <td class="text-end ">
                                    <div class="btn-group btn-group-sm">
                                        <button class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#editServiceModal" data-service="{{ json_encode($service) }}">
                                            <i data-feather="edit" class="" width="12" height="12"></i>
                                        </button>
                                        <form action="{{ route('services.destroy', $service->id) }}" method="POST" class="d-inline">
                                            @csrf @method('DELETE')
                                            <button type="submit" onclick="return confirm('Delete this service?')" class="btn btn-outline-danger">
                                                <i data-feather="trash-2" width="12" height="12"></i>
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                            @empty
                            <tr>
                                <td colspan="5" class="text-center py-5">
                                    <div class="mb-3"><i class="ri-briefcase-line text-muted" style="font-size:64px;"></i></div>
                                    <h5 class="text-muted mb-2">No Services Found</h5>
                                    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createServiceModal">
                                        <i class="ri-add-line me-1"></i> Create Service
                                    </button>
                                </td>
                            </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
                @if($services->hasPages())
                    <div class="card-footer bg-transparent border-top-0">
                        <div class="d-flex justify-content-between align-items-center">
                            <p class="mb-0 text-muted">Showing {{ $services->firstItem() }} to {{ $services->lastItem() }} of {{ $services->total() }} entries</p>
                            {{ $services->links() }}
                        </div>
                    </div>
                @endif
            </div>
        </div>
    </div>
</div>

<!-- Create Modal -->
@include('admin.services.partials.create')

<!-- Edit Modal -->
@include('admin.services.partials.edit')

<style>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
@endsection

@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', function() {
    const editModal = document.getElementById('editServiceModal');
    editModal.addEventListener('show.bs.modal', function (event) {
        const service = JSON.parse(event.relatedTarget.getAttribute('data-service'));
        document.getElementById('editServiceTitle').value = service.name;
        document.getElementById('editServiceDescription').value = service.description || '';
        document.getElementById('editServiceIsActive').checked = service.is_active;
        document.getElementById('editServiceForm').action = `/admin/services/${service.id}`;
        const currentImage = document.getElementById('currentServiceImage');
        currentImage.innerHTML = service.image
            ? `<img src="/storage/${service.image}" width="60" class="rounded">`
            : '<small class="text-muted">No image uploaded</small>';
    });

    const viewModal = document.getElementById('viewServiceModal');
    viewModal.addEventListener('show.bs.modal', function (event) {
        const service = JSON.parse(event.relatedTarget.getAttribute('data-service'));
        const detailsDiv = document.getElementById('serviceDetails');
        detailsDiv.innerHTML = `
            <h5>${service.nam}</h5>
            <p>${service.description || 'No description provided'}</p>
            <p>Status: <span class="badge ${service.is_active ? 'bg-success' : 'bg-secondary'}">${service.is_active ? 'Active' : 'Inactive'}</span></p>
        `;
    });
});
</script>
@endpush
