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
                        <h4 class="fw-bold mb-1">🏠 Vastu Shastra Management</h4>
                        <p class="text-muted mb-0">Manage vastu services, experts, and bookings.</p>
                    </div>
                    <div class="d-flex gap-2">
                        <a href="{{ route('admin.vastu-bookings.index') }}" class="btn btn-outline-warning rounded-pill px-4">
                            <i data-feather="calendar" class="me-1" width="16"></i> View Bookings
                        </a>
                        <button class="btn btn-primary rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#createVastuModal">
                            <i data-feather="plus" class="me-1" width="16"></i> Add Vastu
                        </button>
                    </div>
                </div>
            </div>

            <!-- Vastus Table -->
            <div class="card shadow-sm border-0">
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th class="ps-4">Vastu</th>
                                    <th>Price</th>
                                    <th>Duration</th>
                                    <th>Rating</th>
                                    <th>Bookings</th>
                                    <th>Status</th>
                                    <th class="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($vastus as $vastu)
                                    <tr>
                                        <td class="ps-4">
                                            <div class="d-flex align-items-center gap-3">
                                                @if($vastu->image)
                                                    <img src="/storage/{{ $vastu->image }}" width="50" height="50" class="rounded-3 object-fit-cover">
                                                @else
                                                    <div class="bg-warning bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center" style="width:50px;height:50px">🏠</div>
                                                @endif
                                                <div>
                                                    <div class="fw-semibold">{{ ucfirst($vastu->name) }}</div>
                                                    <div class="text-muted small">{{ $vastu->categories->pluck('name')->join(', ') ?: '—' }}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="fw-semibold text-success">₹{{ number_format($vastu->price) }}</td>
                                        <td>{{ $vastu->duration ?: '—' }}</td>
                                        <td>
                                            <span class="badge bg-warning text-dark">⭐ {{ number_format($vastu->rating_avg, 1) }}</span>
                                            <span class="text-muted small">({{ $vastu->rating_count }})</span>
                                        </td>
                                        <td><span class="badge bg-primary rounded-pill">{{ $vastu->total_bookings }}</span></td>
                                        <td>
                                            @if($vastu->is_active)
                                                <span class="badge bg-success rounded-pill">Active</span>
                                            @else
                                                <span class="badge bg-secondary rounded-pill">Inactive</span>
                                            @endif
                                        </td>
                                        <td class="text-end pe-4">
                                            <button class="btn btn-sm btn-outline-primary rounded-pill me-1"
                                                data-bs-toggle="modal" data-bs-target="#editVastuModal"
                                                data-vastu="{{ json_encode(['id'=>$vastu->id,'name'=>$vastu->name,'description'=>$vastu->description,'duration'=>$vastu->duration,'price'=>$vastu->price,'is_active'=>$vastu->is_active,'image'=>$vastu->image,'categories'=>$vastu->categories->pluck('id'),'pandits'=>$vastu->pandits->pluck('id'),'benefits'=>$vastu->benefits->pluck('title'),'includes'=>$vastu->includes->pluck('title')]) }}">
                                                Edit
                                            </button>
                                            <form action="{{ route('admin.vastus.destroy', $vastu) }}" method="POST" class="d-inline">
                                                @csrf @method('DELETE')
                                                <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="return confirm('Delete this vastu?')">Delete</button>
                                            </form>
                                        </td>
                                    </tr>
                                @empty
                                    <tr><td colspan="7" class="text-center py-5 text-muted">No Vastu services found.</td></tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                    <div class="p-3">{{ $vastus->links() }}</div>
                </div>
            </div>
        </div>
    </div>
</div>

{{-- ─── CREATE MODAL ─── --}}
<div class="modal fade" id="createVastuModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form action="{{ route('admin.vastus.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-header bg-primary text-white border-0">
                    <h5 class="modal-title">🏠 Create New Vastu Service</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-0">
                    <ul class="nav nav-tabs nav-justified border-bottom-0 bg-light-subtle" id="createVastuTabs" role="tablist">
                        <li class="nav-item">
                            <a class="nav-link active fw-semibold py-3" id="create-general-tab" data-bs-toggle="tab" href="#create-general" role="tab">General Info</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3" id="create-details-tab" data-bs-toggle="tab" href="#create-details" role="tab">Experts & Benefits</a>
                        </li>
                    </ul>

                    <div class="tab-content border-top p-4">
                        <div class="tab-pane fade show active" id="create-general" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold">Name <span class="text-danger">*</span></label>
                                    <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., House Vastu Analysis" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Price (₹) <span class="text-danger">*</span></label>
                                    <input type="number" name="price" class="form-control rounded-pill" placeholder="2999" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Duration <span class="text-danger">*</span></label>
                                    <input type="text" name="duration" class="form-control rounded-pill" placeholder="e.g., 2 hours" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Description <span class="text-danger">*</span></label>
                                    <textarea name="description" class="form-control rounded-4" rows="3" placeholder="What is this service about?" required></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Image <span class="text-danger">*</span></label>
                                    <input type="file" name="image" class="form-control" accept="image/*" required>
                                </div>
                                <div class="col-12 mt-3">
                                    <label class="form-label fw-semibold text-primary">Categories</label>
                                    <div class="row g-2">
                                        @foreach($categories as $cat)
                                            <div class="col-4">
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" name="category_ids[]" value="{{ $cat->id }}" id="cat_{{ $cat->id }}">
                                                    <label class="form-check-label small" for="cat_{{ $cat->id }}">{{ $cat->name }}</label>
                                                </div>
                                            </div>
                                        @endforeach
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="tab-pane fade" id="create-details" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-12">
                                    <label class="form-label fw-semibold text-warning">Assign Expert <span class="text-danger">*</span></label>
                                    <select name="pandit_ids[]" class="form-select rounded-pill" required>
                                        <option value="">Select Expert...</option>
                                        @foreach($pandits as $pandit)
                                            <option value="{{ $pandit->id }}">{{ ucfirst($pandit->name) }}</option>
                                        @endforeach
                                    </select>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold text-success">Benefits <span class="text-danger">*</span></label>
                                    <div id="createBenefits">
                                        <input type="text" name="benefits[]" class="form-control form-control-sm rounded-pill mb-2" placeholder="e.g., Better energy flow" required>
                                    </div>
                                    <button type="button" onclick="addField('createBenefits','benefits[]')" class="btn btn-sm btn-outline-success rounded-pill">+ Add Benefit</button>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold text-info">What's Included <span class="text-danger">*</span></label>
                                    <div id="createIncludes">
                                        <input type="text" name="includes[]" class="form-control form-control-sm rounded-pill mb-2" placeholder="e.g., Full map analysis" required>
                                    </div>
                                    <button type="button" onclick="addField('createIncludes','includes[]')" class="btn btn-sm btn-outline-info rounded-pill">+ Add Item</button>
                                </div>
                                <div class="col-12 mt-4 border-top pt-3">
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" name="is_active" value="1" id="createIsActive" checked>
                                        <label class="form-check-label fw-semibold" for="createIsActive">Active (visible to users)</label>
                                    </div>
                                    <p class="text-muted small mt-2">Slots can be managed after creating the Vastu service from the Edit menu.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary rounded-pill px-4">Create Vastu</button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- ─── EDIT MODAL ─── --}}
<div class="modal fade" id="editVastuModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form id="editVastuForm" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="modal-header bg-warning text-dark border-0">
                    <h5 class="modal-title">✏️ Edit Vastu Service</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-0">
                    <ul class="nav nav-tabs nav-justified border-bottom-0 bg-light-subtle" id="editVastuTabs" role="tablist">
                        <li class="nav-item">
                            <a class="nav-link active fw-semibold py-3" id="edit-general-tab" data-bs-toggle="tab" href="#edit-general" role="tab">General Info</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3" id="edit-details-tab" data-bs-toggle="tab" href="#edit-details" role="tab">Experts & Benefits</a>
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
                                    <label class="form-label fw-semibold">Duration <span class="text-danger">*</span></label>
                                    <input type="text" name="duration" id="editDuration" class="form-control rounded-pill" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Description <span class="text-danger">*</span></label>
                                    <textarea name="description" id="editDescription" class="form-control rounded-4" rows="3" required></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Update Image</label>
                                    <div id="editImagePreview" class="mb-2"></div>
                                    <input type="file" name="image" class="form-control" accept="image/*">
                                </div>
                                <div class="col-12 mt-3">
                                    <label class="form-label fw-semibold text-primary">Categories</label>
                                    <div class="row g-2" id="editCategories">
                                        @foreach($categories as $cat)
                                            <div class="col-4">
                                                <div class="form-check">
                                                    <input class="form-check-input edit-category-cb" type="checkbox" name="category_ids[]" value="{{ $cat->id }}" id="edit_cat_{{ $cat->id }}">
                                                    <label class="form-check-label small" for="edit_cat_{{ $cat->id }}">{{ $cat->name }}</label>
                                                </div>
                                            </div>
                                        @endforeach
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="tab-pane fade" id="edit-details" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-12">
                                    <label class="form-label fw-semibold text-warning">Assign Expert <span class="text-danger">*</span></label>
                                    <select name="pandit_ids[]" id="editPanditSelect" class="form-select rounded-pill" required>
                                        <option value="">Select Expert...</option>
                                        @foreach($pandits as $pandit)
                                            <option value="{{ $pandit->id }}">{{ ucfirst($pandit->name) }}</option>
                                        @endforeach
                                    </select>
                                    <small class="text-muted ps-2">This expert will be assigned to the generated slots.</small>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold text-success">Benefits <span class="text-danger">*</span></label>
                                    <div id="editBenefits"></div>
                                    <button type="button" onclick="addField('editBenefits','benefits[]')" class="btn btn-sm btn-outline-success rounded-pill mt-1">+ Add Benefit</button>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold text-info">What's Included <span class="text-danger">*</span></label>
                                    <div id="editIncludes"></div>
                                    <button type="button" onclick="addField('editIncludes','includes[]')" class="btn btn-sm btn-outline-info rounded-pill mt-1">+ Add Item</button>
                                </div>
                                <div class="col-12 mt-4 border-top pt-3">
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" name="is_active" value="1" id="editIsActive">
                                        <label class="form-check-label fw-semibold" for="editIsActive">Service is Active</label>
                                    </div>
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
                                        <div class="col-md-12 text-end">
                                            <button type="button" class="btn btn-sm btn-secondary rounded-pill px-3 me-2" onclick="toggleNewAvailabilityForm()">Cancel</button>
                                            <button type="button" class="btn btn-sm btn-success rounded-pill px-3" id="saveAvailabilityBtn" onclick="saveNewAvailability('vastu')">Generate Slots</button>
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
    function addField(containerId, fieldName) {
        const container = document.getElementById(containerId);
        const input = document.createElement('input');
        input.type = 'text';
        input.name = fieldName;
        input.required = true;
        input.className = 'form-control form-control-sm rounded-pill mb-2';
        container.appendChild(input);
    }

    document.getElementById('editVastuModal').addEventListener('show.bs.modal', function(e) {
        const vastu = JSON.parse(e.relatedTarget.getAttribute('data-vastu'));

        document.getElementById('editVastuForm').action = `/admin/vastus/` + vastu.id;
        document.getElementById('editName').value = vastu.name;
        document.getElementById('editPrice').value = vastu.price;
        document.getElementById('editDuration').value = vastu.duration ?? '';
        document.getElementById('editDescription').value = vastu.description ?? '';
        document.getElementById('editIsActive').checked = !!vastu.is_active;

        // Image previews
        document.getElementById('editImagePreview').innerHTML = vastu.image
            ? `<img src="/storage/${vastu.image}" width="60" class="rounded border">` : '';

        // Categories
        document.querySelectorAll('.edit-category-cb').forEach(cb => {
            cb.checked = vastu.categories.includes(parseInt(cb.value));
        });

        // Pandit/Expert
        const panditSelect = document.getElementById('editPanditSelect');
        panditSelect.value = vastu.pandits.length > 0 ? vastu.pandits[0] : '';

        // Benefits
        const benefitsDiv = document.getElementById('editBenefits');
        benefitsDiv.innerHTML = '';
        (vastu.benefits ?? []).forEach(b => {
            const inp = document.createElement('input');
            inp.type = 'text'; inp.name = 'benefits[]'; inp.value = b; inp.required = true;
            inp.className = 'form-control form-control-sm rounded-pill mb-2';
            benefitsDiv.appendChild(inp);
        });

        // Includes
        const includesDiv = document.getElementById('editIncludes');
        includesDiv.innerHTML = '';
        (vastu.includes ?? []).forEach(inc => {
            const inp = document.createElement('input');
            inp.type = 'text'; inp.name = 'includes[]'; inp.value = inc; inp.required = true;
            inp.className = 'form-control form-control-sm rounded-pill mb-2';
            includesDiv.appendChild(inp);
        });

        // Load Availabilities
        currentVastuId = vastu.id;
        loadAvailabilities('vastu', vastu.id);
        
        // Reset to first tab
        const firstTab = new bootstrap.Tab(document.getElementById('edit-general-tab'));
        firstTab.show();
    });

    // ─── AVAILABILITY AJAX HELPERS ───
    let currentVastuId = null;

    function toggleNewAvailabilityForm() {
        const form = document.getElementById('newAvailabilityForm');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    }

    async function loadAvailabilities(type, id) {
        const tbody = document.getElementById('availabilityListBody');
        tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4">Loading...</td></tr>';
        
        try {
            const response = await fetch(`/admin/service-availabilities?service_type=${type}&service_id=${id}`, {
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

    async function saveNewAvailability(type) {
        const panditId = document.getElementById('editPanditSelect').value;
        if (!panditId) {
            alert('Please select an expert in the "Experts & Benefits" tab first.');
            return;
        }

        const date = document.getElementById('slot_date').value;
        const start = document.getElementById('slot_start').value;
        const end = document.getElementById('slot_end').value;

        if (!date || !start || !end) {
            alert('Please fill all availability fields.');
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
                    creator_id: panditId,
                    service_type: type,
                    service_id: currentVastuId,
                    date: date,
                    start_time: start,
                    end_time: end,
                    slot_duration_minutes: 60
                })
            });

            const result = await response.json();
            if (response.ok) {
                toggleNewAvailabilityForm();
                loadAvailabilities(type, currentVastuId);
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
                loadAvailabilities('vastu', currentVastuId);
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
