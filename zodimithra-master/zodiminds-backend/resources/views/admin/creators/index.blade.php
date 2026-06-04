@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12"> 
                    @if(session('success'))
                        <div class="alert alert-success alert-dismissible fade show border-0 shadow-sm rounded-4 mb-4" role="alert">
                            <i data-feather="check-circle" class="me-2" width="20"></i>
                            {{ session('success') }}
                            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                        </div>
                    @endif

                    @if($errors->any())
                        <div class="alert alert-danger alert-dismissible fade show border-0 shadow-sm rounded-4 mb-4 text-white bg-danger" role="alert">
                            <ul class="mb-0 list-unstyled">
                                @foreach($errors->all() as $error)
                                    <li><i data-feather="alert-circle" class="me-2" width="18"></i> {{ $error }}</li>
                                @endforeach
                            </ul>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
                        </div>
                    @endif

                    <!-- Header Section -->
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4 d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Authors / Creators</h2>
                                <p class="text-muted mb-0">Manage external and astrologer creators</p>
                            </div>
                            <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal"
                                data-bs-target="#createCreatorModal">
                                <i data-feather="plus" class="me-2" width="18"></i> Add New Author
                            </button>
                        </div>
                    </div>

                    <!-- Creators Table -->
                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th class="ps-4">Image</th>
                                            <th>Name</th>
                                            <th>Type</th>
                                            <th>Role</th>
                                            <th>Created</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($creators as $creator)
                                            <tr class="creator-row">
                                                <td class="ps-4">
                                                    @php $details = $creator->unified_details; @endphp
                                                    <img src="{{ $details['image'] ?? asset('assets/images/default-avatar.png') }}"
                                                        class="rounded shadow-sm" width="40" height="40"
                                                        style="object-fit:cover;">
                                                </td>
                                                <td>
                                                    <span class="fw-semibold">{{ $details['name'] }}</span>
                                                    @if($creator->type === 'astrologer')
                                                        <span class="badge bg-light-info text-info small ms-1">Astrologer</span>
                                                    @endif
                                                </td>
                                                <td>
                                                    <span class="badge {{ $creator->type === 'astrologer' ? 'bg-info' : 'bg-primary' }} rounded-pill text-white">
                                                        {{ ucfirst($creator->type) }}
                                                    </span>
                                                </td>
                                                <td><span class="text-muted">{{ $details['role'] ?? '—' }}</span></td>
                                                <td><span class="text-muted small">{{ $creator->created_at->format('M d, Y') }}</span></td>
                                                <td class="text-end pe-4">
                                                    @if($creator->type === 'external')
                                                        <div class="btn-group" role="group">
                                                            <button
                                                                class="btn btn-sm btn-outline-warning rounded-start-pill edit-creator-btn"
                                                                data-bs-toggle="modal" data-bs-target="#editCreatorModal"
                                                                data-creator="{{ json_encode($creator) }}">
                                                                <i data-feather="edit" width="16"></i>
                                                            </button>

                                                            <form action="{{ route('admin.creators.destroy', $creator->id) }}" method="POST" class="d-inline">
                                                                @csrf @method('DELETE')
                                                                <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill" onclick="return confirm('Are you sure?')">
                                                                    <i data-feather="trash-2" width="16"></i>
                                                                </button>
                                                            </form>
                                                        </div>
                                                    @else
                                                        <span class="text-muted small">Managed automatically</span>
                                                    @endif
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="6" class="text-center py-5 text-muted">No authors found.</td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            <div class="mt-4">
                                {{ $creators->links() }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Creator Modal -->
    <div class="modal fade" id="createCreatorModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('admin.creators.store') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <div class="modal-header bg-primary text-white border-0">
                        <h5 class="modal-title">Create New Author</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Author Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Swami Sivananda" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Speciality</label>
                            <input type="text" name="speciality" class="form-control rounded-pill" placeholder="e.g., Spiritual Teacher">
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Role</label>
                            <select name="role_ids[]" id="createRoleIds" class="form-select rounded-pill role-ids-select">
                                <option value="">Select Role</option>
                                @foreach($availableRoles as $role)
                                    <option value="{{ $role->id }}" data-name="{{ strtolower($role->name) }}">{{ $role->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="mb-3 healer-price-container d-none">
                            <label class="form-label fw-semibold">Session Price (₹) <span class="text-danger">*</span></label>
                            <input type="number" name="session_price" class="form-control rounded-pill" placeholder="e.g., 500" min="0" step="0.01">
                        </div>
                        <div class="mb-3 services-select-container d-none">
                            <label class="form-label fw-semibold text-success d-block mb-2">Healing Services</label>
                            <div class="row g-2">
                                @foreach($healingServices as $service)
                                    <div class="col-6">
                                        <div class="form-check custom-checkbox">
                                            <input class="form-check-input" type="checkbox" name="service_ids[]" 
                                                value="{{ $service->id }}" id="service_{{ $service->id }}">
                                            <label class="form-check-label small" for="service_{{ $service->id }}">
                                                {{ $service->name }}
                                            </label>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                            <small class="text-muted mt-2 d-block">Select all applicable modalities</small>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold d-block mb-2 text-primary">Languages Known</label>
                            <div class="row g-2">
                                @foreach($languages as $language)
                                    <div class="col-4">
                                        <div class="form-check p-0">
                                            <input class="form-check-input ms-0 me-2" type="checkbox" name="language_ids[]" 
                                                value="{{ $language->id }}" id="lang_{{ $language->id }}">
                                            <label class="form-check-label small" for="lang_{{ $language->id }}">
                                                {{ $language->name }}
                                            </label>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Profile Image <span class="text-danger">*</span></label>
                            <input type="file" name="image" class="form-control rounded-pill" accept="image/*" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Cover Image <span class="text-danger">*</span></label>
                            <input type="file" name="cover_image" class="form-control rounded-pill" accept="image/*" required>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4">Create Author</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Creator Modal -->
    <div class="modal fade" id="editCreatorModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form id="editCreatorForm" method="POST" enctype="multipart/form-data">
                    @csrf @method('PUT')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title text-white">Edit Author</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Author Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editName" class="form-control rounded-pill" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Speciality</label>
                            <input type="text" name="speciality" id="editSpeciality" class="form-control rounded-pill" placeholder="e.g., Spiritual Teacher">
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Role</label>
                            <select name="role_ids[]" id="editRoleIds" class="form-select rounded-pill role-ids-select">
                                <option value="">Select Role</option>
                                @foreach($availableRoles as $role)
                                    <option value="{{ $role->id }}" data-name="{{ strtolower($role->name) }}">{{ $role->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="mb-3 edit-healer-price-container d-none">
                            <label class="form-label fw-semibold">Session Price (₹) <span class="text-danger">*</span></label>
                            <input type="number" name="session_price" id="editSessionPrice" class="form-control rounded-pill" placeholder="e.g., 500" min="0" step="0.01">
                        </div>
                        <div class="mb-3 edit-services-select-container d-none">
                            <label class="form-label fw-semibold text-warning d-block mb-2">Update Healing Services</label>
                            <div class="row g-2">
                                @foreach($healingServices as $service)
                                    <div class="col-6">
                                        <div class="form-check custom-checkbox">
                                            <input class="form-check-input edit-service-checkbox" type="checkbox" name="service_ids[]" 
                                                value="{{ $service->id }}" id="edit_service_{{ $service->id }}">
                                            <label class="form-check-label small" for="edit_service_{{ $service->id }}">
                                                {{ $service->name }}
                                            </label>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                            <small class="text-muted mt-2 d-block">Tags the healer with these modalities</small>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold d-block mb-2 text-primary">Update Languages</label>
                            <div class="row g-2">
                                @foreach($languages as $language)
                                    <div class="col-4">
                                        <div class="form-check p-0">
                                            <input class="form-check-input ms-0 me-2 edit-language-checkbox" type="checkbox" name="language_ids[]" 
                                                value="{{ $language->id }}" id="edit_lang_{{ $language->id }}">
                                            <label class="form-check-label small" for="edit_lang_{{ $language->id }}">
                                                {{ $language->name }}
                                            </label>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Update Profile Image</label>
                            <div id="currentImageContainer" class="mb-2"></div>
                            <input type="file" name="image" class="form-control rounded-pill" accept="image/*">
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Update Cover Image</label>
                            <div id="currentCoverImageContainer" class="mb-2"></div>
                            <input type="file" name="cover_image" class="form-control rounded-pill" accept="image/*">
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
                // Logic to toggle services based on "Healer" role selection
                const updateServicesVisibility = (modal) => {
                    const select = modal.querySelector('.role-ids-select');
                    const servicesContainer = modal.querySelector('.services-select-container, .edit-services-select-container');
                    const priceContainer = modal.querySelector('.healer-price-container, .edit-healer-price-container');

                    const isHealer = select &&
                        select.options[select.selectedIndex] &&
                        select.options[select.selectedIndex].getAttribute('data-name') === 'healer';

                    servicesContainer?.classList.toggle('d-none', !isHealer);
                    priceContainer?.classList.toggle('d-none', !isHealer);
                };

                document.addEventListener('change', function(e) {
                    if (e.target.classList.contains('role-ids-select')) {
                        updateServicesVisibility(e.target.closest('.modal-content'));
                    }
                });

                const editModal = document.getElementById('editCreatorModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const creator = JSON.parse(event.relatedTarget.getAttribute('data-creator'));
                    document.getElementById('editName').value = creator.name;
                    document.getElementById('editSpeciality').value = creator.speciality || '';
                    document.getElementById('editCreatorForm').action = `/admin/creators/${creator.id}`;

                    // Set roles (Single Select)
                    const roleSelect = document.getElementById('editRoleIds');
                    if (creator.roles && creator.roles.length > 0) {
                        roleSelect.value = creator.roles[0].id;
                    } else {
                        roleSelect.value = '';
                    }
                    updateServicesVisibility(editModal);

                    // Set session price if healer
                    document.getElementById('editSessionPrice').value =
                        creator.session_pricing ? creator.session_pricing.price : '';

                    // Set services if healer
                    const serviceCheckboxes = document.querySelectorAll('.edit-service-checkbox');
                    serviceCheckboxes.forEach(cb => cb.checked = false); // Clear first
                    if (creator.services) {
                        const serviceIds = creator.services.map(s => s.id);
                        serviceCheckboxes.forEach(cb => {
                            if (serviceIds.includes(parseInt(cb.value))) {
                                cb.checked = true;
                            }
                        });
                    }

                    // Set languages (Multi Select)
                    const languageCheckboxes = document.querySelectorAll('.edit-language-checkbox');
                    languageCheckboxes.forEach(cb => cb.checked = false);
                    if (creator.languages) {
                        const langIds = creator.languages.map(l => l.id);
                        languageCheckboxes.forEach(cb => {
                            if (langIds.includes(parseInt(cb.value))) {
                                cb.checked = true;
                            }
                        });
                    }

                    const container = document.getElementById('currentImageContainer');
                    container.innerHTML = creator.image
                        ? `<img src="/storage/${creator.image}" width="60" class="rounded border">`
                        : '';

                    const coverContainer = document.getElementById('currentCoverImageContainer');
                    coverContainer.innerHTML = creator.cover_image
                        ? `<img src="/storage/${creator.cover_image}" width="100" class="rounded border">`
                        : '';
                });
            });
        </script>
    @endpush
@endsection
