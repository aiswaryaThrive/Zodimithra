@extends('layouts.app')

@section('content')
<div class="page-wrapper">
<div class="page-breadcrumb">
    <div class="row">
        <div class="col-12">
            @if(session('success'))
                <div class="alert alert-success alert-dismissible fade show border-0 shadow-sm rounded-4 mb-4" role="alert">
                    <i data-feather="check-circle" class="me-2" width="18"></i> {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            @endif
            @if($errors->any())
                <div class="alert alert-danger alert-dismissible fade show border-0 shadow-sm rounded-4 mb-4" role="alert">
                    <ul class="mb-0 list-unstyled">
                        @foreach($errors->all() as $error)
                            <li><i data-feather="alert-circle" class="me-2" width="16"></i> {{ $error }}</li>
                        @endforeach
                    </ul>
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            @endif

            <!-- Header -->
            <div class="card shadow-lg border-0 mb-4">
                <div class="card-body p-4 d-flex align-items-center justify-content-between">
                    <div>
                        <h4 class="fw-bold mb-1">🔢 Numerology Services Management</h4>
                        <p class="text-muted mb-0">Manage numerology services and session bookings.</p>
                    </div>
                    <div class="d-flex gap-2">
                        <a href="{{ route('admin.numerology-bookings.index') }}" class="btn btn-outline-warning rounded-pill px-4">
                            <i data-feather="calendar" class="me-1" width="16"></i> View Bookings
                        </a>
                        <button class="btn btn-primary rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#createNumerologyModal">
                            <i data-feather="plus" class="me-1" width="16"></i> Add Service
                        </button>
                    </div>
                </div>
            </div>

            <!-- Services Table -->
            <div class="card shadow-sm border-0">
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th class="ps-4">Service</th>
                                    <th>Price</th>
                                    <th>Duration</th>
                                    <th>Popular</th>
                                    <th>Bookings</th>
                                    <th>Status</th>
                                    <th class="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($services as $service)
                                    <tr>
                                        <td class="ps-4">
                                            <div class="d-flex align-items-center gap-3">
                                                @if($service->image)
                                                    <img src="/storage/{{ $service->image }}" width="50" height="50" class="rounded-3 object-fit-cover">
                                                @else
                                                    <div class="bg-purple bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center" style="width:50px;height:50px;background:#f3e8ff">
                                                        🔢
                                                    </div>
                                                @endif
                                                <div>
                                                    <div class="fw-semibold">{{ ucfirst($service->name) }}</div>
                                                    <div class="text-muted small">{{ Str::limit($service->description, 50) }}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="fw-semibold text-success">₹{{ number_format($service->price) }}</td>
                                        <td>{{ $service->duration ?: '—' }}</td>
                                        <td>
                                            @if($service->is_popular)
                                                <span class="badge bg-warning text-dark rounded-pill">Popular</span>
                                            @else
                                                <span class="text-muted small">—</span>
                                            @endif
                                        </td>
                                        <td><span class="badge bg-primary rounded-pill">{{ $service->total_bookings }}</span></td>
                                        <td>
                                            @if($service->is_active)
                                                <span class="badge bg-success rounded-pill">Active</span>
                                            @else
                                                <span class="badge bg-secondary rounded-pill">Inactive</span>
                                            @endif
                                        </td>
                                        <td class="text-end pe-4">
                                            <button class="btn btn-sm btn-outline-primary rounded-pill me-1"
                                                data-bs-toggle="modal" data-bs-target="#editNumerologyModal"
                                                data-service="{{ json_encode(['id'=>$service->id,'name'=>$service->name,'description'=>$service->description,'duration'=>$service->duration,'price'=>$service->price,'is_popular'=>$service->is_popular,'is_active'=>$service->is_active,'image'=>$service->image]) }}">
                                                Edit
                                            </button>
                                            <form action="{{ route('admin.numerology.destroy', $service) }}" method="POST" class="d-inline">
                                                @csrf @method('DELETE')
                                                <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="return confirm('Delete this service?')">Delete</button>
                                            </form>
                                        </td>
                                    </tr>
                                @empty
                                    <tr><td colspan="7" class="text-center py-5 text-muted">No numerology services found.</td></tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                    <div class="p-3">{{ $services->links() }}</div>
                </div>
            </div>
        </div>
    </div>
</div>

{{-- ─── CREATE MODAL ─── --}}
<div class="modal fade" id="createNumerologyModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form action="{{ route('admin.numerology.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-header bg-primary text-white border-0">
                    <h5 class="modal-title">🔢 Create Numerology Service</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-0">
                    <ul class="nav nav-tabs nav-justified border-bottom-0 bg-light-subtle" role="tablist">
                        <li class="nav-item">
                            <a class="nav-link active fw-semibold py-3" data-bs-toggle="tab" href="#create-general" role="tab">General Info</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3" data-bs-toggle="tab" href="#create-slots-info" role="tab">Availability Note</a>
                        </li>
                    </ul>

                    <div class="tab-content border-top p-4">
                        <div class="tab-pane fade show active" id="create-general" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold">Name <span class="text-danger">*</span></label>
                                    <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Life Path Number Reading" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Price (₹) <span class="text-danger">*</span></label>
                                    <input type="number" name="price" class="form-control rounded-pill" placeholder="999" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Duration</label>
                                    <input type="text" name="duration" class="form-control rounded-pill" placeholder="e.g., 60 mins">
                                </div>
                                <div class="col-md-6 d-flex align-items-end gap-4">
                                    <div class="form-check form-switch mt-2">
                                        <input class="form-check-input" type="checkbox" name="is_popular" value="1" id="createIsPopular">
                                        <label class="form-check-label fw-semibold" for="createIsPopular">Mark as Popular</label>
                                    </div>
                                    <div class="form-check form-switch mt-2">
                                        <input class="form-check-input" type="checkbox" name="is_active" value="1" id="createIsActive" checked>
                                        <label class="form-check-label fw-semibold" for="createIsActive">Active</label>
                                    </div>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Description</label>
                                    <textarea name="description" class="form-control rounded-4" rows="3" placeholder="What is this numerology service about?"></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Image</label>
                                    <input type="file" name="image" class="form-control" accept="image/*">
                                </div>
                            </div>
                        </div>

                        <div class="tab-pane fade" id="create-slots-info" role="tabpanel">
                            <div class="alert alert-info border-0 rounded-4 p-4">
                                <h6 class="fw-bold"><i data-feather="info" class="me-2" width="16"></i> Availability & Slots</h6>
                                <p class="mb-0">After creating the service, open the <strong>Edit</strong> modal to manage availability windows and generate time slots via the <strong>Availability & Slots</strong> tab. Slots are tied to a Creator (expert) and date range you define.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary rounded-pill px-4">Create Service</button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- ─── EDIT MODAL ─── --}}
<div class="modal fade" id="editNumerologyModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form id="editNumerologyForm" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="modal-header bg-warning text-dark border-0">
                    <h5 class="modal-title">✏️ Edit Numerology Service</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-0">
                    <ul class="nav nav-tabs nav-justified border-bottom-0 bg-light-subtle" id="editNumerologyTabs" role="tablist">
                        <li class="nav-item">
                            <a class="nav-link active fw-semibold py-3" id="edit-general-tab" data-bs-toggle="tab" href="#edit-general" role="tab">General Info</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3 text-primary" id="edit-slots-tab" data-bs-toggle="tab" href="#edit-slots" role="tab">📅 Availability & Slots</a>
                        </li>
                    </ul>

                    <div class="tab-content border-top p-4">
                        <div class="tab-pane fade show active" id="edit-general" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold">Name <span class="text-danger">*</span></label>
                                    <input type="text" name="name" id="editName" class="form-control rounded-pill" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Price (₹) <span class="text-danger">*</span></label>
                                    <input type="number" name="price" id="editPrice" class="form-control rounded-pill" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Duration</label>
                                    <input type="text" name="duration" id="editDuration" class="form-control rounded-pill">
                                </div>
                                <div class="col-md-6 d-flex align-items-end gap-4">
                                    <div class="form-check form-switch mt-2">
                                        <input class="form-check-input" type="checkbox" name="is_popular" value="1" id="editIsPopular">
                                        <label class="form-check-label fw-semibold" for="editIsPopular">Mark as Popular</label>
                                    </div>
                                    <div class="form-check form-switch mt-2">
                                        <input class="form-check-input" type="checkbox" name="is_active" value="1" id="editIsActive">
                                        <label class="form-check-label fw-semibold" for="editIsActive">Active</label>
                                    </div>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Description</label>
                                    <textarea name="description" id="editDescription" class="form-control rounded-4" rows="3"></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Update Image</label>
                                    <div id="editImagePreview" class="mb-2"></div>
                                    <input type="file" name="image" class="form-control" accept="image/*">
                                </div>
                            </div>
                        </div>

                        <div class="tab-pane fade" id="edit-slots" role="tabpanel">
                            <div id="availabilitySection">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <h6 class="fw-bold mb-0">Current Availabilities</h6>
                                    <button type="button" class="btn btn-sm btn-primary rounded-pill px-3" onclick="toggleNewAvailabilityForm()">
                                        + New Availability
                                    </button>
                                </div>

                                <div id="newAvailabilityForm" class="bg-light p-3 rounded-4 mb-4" style="display: none;">
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <label class="form-label small fw-bold">Creator / Expert</label>
                                            <select id="slot_creator_id" class="form-select form-select-sm rounded-pill">
                                                <option value="">Select Creator...</option>
                                                @foreach($creators as $creator)
                                                    <option value="{{ $creator->id }}">{{ $creator->name }}</option>
                                                @endforeach
                                            </select>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label small fw-bold">Date</label>
                                            <input type="date" id="slot_date" class="form-control form-control-sm rounded-pill" min="{{ date('Y-m-d') }}">
                                        </div>
                                        <div class="col-md-3">
                                            <label class="form-label small fw-bold">Start</label>
                                            <input type="time" id="slot_start" class="form-control form-control-sm rounded-pill" value="09:00">
                                        </div>
                                        <div class="col-md-3">
                                            <label class="form-label small fw-bold">End</label>
                                            <input type="time" id="slot_end" class="form-control form-control-sm rounded-pill" value="17:00">
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label small fw-bold">Slot Duration (minutes)</label>
                                            <input type="number" id="slot_duration" class="form-control form-control-sm rounded-pill" value="60" min="15" max="480">
                                        </div>
                                        <div class="col-12 text-end">
                                            <button type="button" class="btn btn-sm btn-secondary rounded-pill px-3 me-2" onclick="toggleNewAvailabilityForm()">Cancel</button>
                                            <button type="button" class="btn btn-sm btn-success rounded-pill px-3" id="saveAvailabilityBtn" onclick="saveNewAvailability()">Generate Slots</button>
                                        </div>
                                    </div>
                                </div>

                                <div class="table-responsive" style="max-height: 300px;">
                                    <table class="table table-sm align-middle small">
                                        <thead class="table-light sticky-top">
                                            <tr>
                                                <th>Date</th>
                                                <th>Time</th>
                                                <th>Slots</th>
                                                <th>Booked</th>
                                                <th class="text-end">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody id="availabilityListBody">
                                            <tr><td colspan="5" class="text-center py-4 text-muted">Loading...</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-warning rounded-pill px-4 text-dark fw-semibold">Save Changes</button>
                </div>
            </form>
        </div>
    </div>
</div>

@push('scripts')
<script>
    let currentServiceId = null;

    document.getElementById('editNumerologyModal').addEventListener('show.bs.modal', function(e) {
        const service = JSON.parse(e.relatedTarget.getAttribute('data-service'));

        document.getElementById('editNumerologyForm').action = `/admin/numerology/${service.id}`;
        document.getElementById('editName').value        = service.name;
        document.getElementById('editPrice').value       = service.price;
        document.getElementById('editDuration').value    = service.duration ?? '';
        document.getElementById('editDescription').value = service.description ?? '';
        document.getElementById('editIsPopular').checked = !!service.is_popular;
        document.getElementById('editIsActive').checked  = !!service.is_active;

        document.getElementById('editImagePreview').innerHTML = service.image
            ? `<img src="/storage/${service.image}" width="60" class="rounded border">` : '';

        currentServiceId = service.id;
        loadAvailabilities(service.id);

        const firstTab = new bootstrap.Tab(document.getElementById('edit-general-tab'));
        firstTab.show();
    });

    function toggleNewAvailabilityForm() {
        const form = document.getElementById('newAvailabilityForm');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    }

    async function loadAvailabilities(id) {
        const tbody = document.getElementById('availabilityListBody');
        tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4">Loading...</td></tr>';

        try {
            const response = await fetch(`/admin/service-availabilities?service_type=numerology&service_id=${id}`, {
                headers: { 'Accept': 'application/json' }
            });
            const data = await response.json();

            tbody.innerHTML = '';
            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-muted">No availabilities defined yet.</td></tr>';
                return;
            }

            data.forEach(item => {
                const row = `
                    <tr id="avail_${item.id}">
                        <td class="fw-semibold">${item.date}</td>
                        <td>${item.start_time} - ${item.end_time}</td>
                        <td><span class="badge bg-light text-dark shadow-sm border">${item.slots_count} slots</span></td>
                        <td><span class="badge bg-${item.booked_slots_count > 0 ? 'warning' : 'success'}">${item.booked_slots_count} booked</span></td>
                        <td class="text-end">
                            <button type="button" class="btn btn-sm btn-link text-danger p-0" onclick="deleteAvailability(${item.id})">
                                <i data-feather="trash-2" style="width:14px"></i>
                            </button>
                        </td>
                    </tr>
                `;
                tbody.insertAdjacentHTML('beforeend', row);
            });
            feather.replace();
        } catch (error) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-danger py-4">Error loading availability list.</td></tr>';
        }
    }

    async function saveNewAvailability() {
        const creatorId = document.getElementById('slot_creator_id').value;
        const date      = document.getElementById('slot_date').value;
        const start     = document.getElementById('slot_start').value;
        const end       = document.getElementById('slot_end').value;
        const duration  = document.getElementById('slot_duration').value;

        if (!creatorId || !date || !start || !end) {
            alert('Please fill all availability fields including the creator.');
            return;
        }

        const btn = document.getElementById('saveAvailabilityBtn');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Generating...';

        try {
            const response = await fetch('/admin/service-availabilities', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': '{{ csrf_token() }}'
                },
                body: JSON.stringify({
                    creator_id:            creatorId,
                    service_type:          'numerology',
                    service_id:            currentServiceId,
                    date:                  date,
                    start_time:            start,
                    end_time:              end,
                    slot_duration_minutes: duration
                })
            });

            const result = await response.json();
            if (response.ok) {
                toggleNewAvailabilityForm();
                loadAvailabilities(currentServiceId);
            } else {
                alert(result.message || 'Error: ' + JSON.stringify(result.errors || 'Unknown error'));
            }
        } catch (error) {
            alert('An unexpected error occurred. Please check console.');
            console.error(error);
        } finally {
            btn.disabled = false;
            btn.innerHTML = 'Generate Slots';
        }
    }

    async function deleteAvailability(id) {
        if (!confirm('Are you sure? This will delete all unbooked slots for this window.')) return;

        try {
            const response = await fetch(`/admin/service-availabilities/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': '{{ csrf_token() }}'
                }
            });
            const result = await response.json();
            if (response.ok) {
                loadAvailabilities(currentServiceId);
            } else {
                alert(result.message || 'Failed to delete availability.');
            }
        } catch (error) {
            alert('Connection error. Could not delete.');
        }
    }
</script>
@endpush
</div>
@endsection
