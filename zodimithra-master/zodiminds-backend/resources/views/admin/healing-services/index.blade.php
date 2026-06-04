@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4 d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Healing Services</h2>
                                <p class="text-muted mb-0">Manage services like Reiki, Pranic Healing, etc.</p>
                            </div>
                            <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal"
                                data-bs-target="#createServiceModal">
                                <i data-feather="plus" class="me-2" width="18"></i> Add Service
                            </button>
                        </div>
                    </div>

                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th>Image</th>
                                            <th>Service Name</th>
                                            <th>Status</th>
                                            <th>Created</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($services as $service)
                                            <tr>
                                                <td>
                                                    @if($service->image)
                                                        <img src="{{ asset('storage/' . $service->image) }}" width="50" class="rounded">
                                                    @else
                                                        <span class="text-muted small">No Image</span>
                                                    @endif
                                                </td>
                                                <td>
                                                    <span class="fw-semibold">{{ $service->name }}</span>
                                                    @if($service->description)
                                                    <div class="small text-muted text-truncate" style="max-width: 200px;">
                                                        {{ $service->description }}
                                                    </div>
                                                    @endif
                                                </td>
                                                <td>
                                                    <span class="badge {{ $service->is_active ? 'bg-success' : 'bg-danger' }}">
                                                        {{ $service->is_active ? 'Active' : 'Inactive' }}
                                                    </span>
                                                </td>
                                                <td><span class="text-muted small">{{ $service->created_at->format('M d, Y') }}</span></td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group" role="group">
                                                        <button
                                                            class="btn btn-sm btn-outline-warning rounded-start-pill edit-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editServiceModal"
                                                            data-service="{{ json_encode($service) }}">
                                                            <i data-feather="edit" width="16"></i>
                                                        </button>
                                                        <form action="{{ route('admin.healing-services.destroy', $service->id) }}" method="POST" class="d-inline">
                                                            @csrf @method('DELETE')
                                                            <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill" onclick="return confirm('Are you sure?')">
                                                                <i data-feather="trash-2" width="16"></i>
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="5" class="text-center py-5 text-muted">No services found.</td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            <div class="mt-4">
                                {{ $services->links() }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Modal -->
    <div class="modal fade" id="createServiceModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('admin.healing-services.store') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <div class="modal-header bg-primary text-white border-0">
                        <h5 class="modal-title">Add New Healing Service</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Service Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Reiki, Theta" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Description</label>
                            <textarea name="description" class="form-control rounded-4" rows="3" placeholder="Description..."></textarea>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Image</label>
                            <input type="file" name="image" class="form-control rounded-pill" accept="image/*">
                        </div>
                        <div class="form-check form-switch mt-3">
                            <input class="form-check-input" type="checkbox" name="is_active" id="isActiveCreate" value="1" checked>
                            <label class="form-check-label fw-semibold" for="isActiveCreate">Active</label>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4">Create</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Modal -->
    <div class="modal fade" id="editServiceModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form id="editForm" method="POST" enctype="multipart/form-data">
                    @csrf @method('PUT')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title text-white">Edit Service</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Service Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editName" class="form-control rounded-pill" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Description</label>
                            <textarea name="description" id="editDesc" class="form-control rounded-4" rows="3"></textarea>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Update Image</label>
                            <div id="currentImageContainer" class="mb-2"></div>
                            <input type="file" name="image" class="form-control rounded-pill" accept="image/*">
                        </div>
                        <div class="form-check form-switch mt-3">
                            <input class="form-check-input" type="checkbox" name="is_active" id="editIsActive" value="1">
                            <label class="form-check-label fw-semibold" for="editIsActive">Active</label>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-warning rounded-pill px-4 text-white">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    @push('scripts')
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                const editModal = document.getElementById('editServiceModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const data = JSON.parse(event.relatedTarget.getAttribute('data-service'));
                    document.getElementById('editName').value = data.name;
                    document.getElementById('editDesc').value = data.description || '';
                    document.getElementById('editIsActive').checked = !!data.is_active;
                    document.getElementById('editForm').action = `/admin/healing-services/${data.id}`;

                    const container = document.getElementById('currentImageContainer');
                    if(data.image) {
                        container.innerHTML = `<img src="/storage/${data.image}" width="60" class="rounded border">`;
                    } else {
                        container.innerHTML = '';
                    }
                });
            });
        </script>
    @endpush
@endsection
