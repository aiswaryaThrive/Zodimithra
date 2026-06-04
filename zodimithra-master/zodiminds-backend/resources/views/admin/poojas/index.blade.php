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
                        <h4 class="fw-bold mb-1">🕯️ E-Pooja Management</h4>
                        <p class="text-muted mb-0">Manage rituals, pandits, and bookings.</p>
                    </div>
                    <div class="d-flex gap-2">
                        <a href="{{ route('admin.pooja-bookings.index') }}" class="btn btn-outline-warning rounded-pill px-4">
                            <i data-feather="calendar" class="me-1" width="16"></i> View Bookings
                        </a>
                        <button class="btn btn-primary rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#createPoojaModal">
                            <i data-feather="plus" class="me-1" width="16"></i> Add Pooja
                        </button>
                    </div>
                </div>
            </div>

            <!-- Poojas Table -->
            <div class="card shadow-sm border-0">
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th class="ps-4">Pooja</th>
                                    <th>Price</th>
                                    <th>Duration</th>
                                    <th>Location</th>
                                    <th>Rating</th>
                                    <th>Bookings</th>
                                    <th>Status</th>
                                    <th class="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($poojas as $pooja)
                                    <tr>
                                        <td class="ps-4">
                                            <div class="d-flex align-items-center gap-3">
                                                @if($pooja->image)
                                                    <img src="/storage/{{ $pooja->image }}" width="50" height="50" class="rounded-3 object-fit-cover">
                                                @else
                                                    <div class="bg-warning bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center" style="width:50px;height:50px">🕯️</div>
                                                @endif
                                                <div>
                                                    <div class="fw-semibold">{{ ucfirst($pooja->name) }}</div>
                                                    <div class="text-muted small">{{ $pooja->categories->pluck('name')->join(', ') ?: '—' }}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="fw-semibold text-success">₹{{ number_format($pooja->price) }}</td>
                                        <td>{{ $pooja->duration ?: '—' }}</td>
                                        <td class="text-muted small">{{ Str::limit($pooja->temple_location, 25) ?: '—' }}</td>
                                        <td>
                                            <span class="badge bg-warning text-dark">⭐ {{ number_format($pooja->rating_avg, 1) }}</span>
                                            <span class="text-muted small">({{ $pooja->rating_count }})</span>
                                        </td>
                                        <td><span class="badge bg-primary rounded-pill">{{ $pooja->total_bookings }}</span></td>
                                        <td>
                                            @if($pooja->is_active)
                                                <span class="badge bg-success rounded-pill">Active</span>
                                            @else
                                                <span class="badge bg-secondary rounded-pill">Inactive</span>
                                            @endif
                                        </td>
                                        <td class="text-end pe-4">
                                            <button class="btn btn-sm btn-outline-primary rounded-pill me-1"
                                                data-bs-toggle="modal" data-bs-target="#editPoojaModal"
                                                data-pooja="{{ json_encode(['id'=>$pooja->id,'name'=>$pooja->name,'description'=>$pooja->description,'duration'=>$pooja->duration,'price'=>$pooja->price,'temple_location'=>$pooja->temple_location,'is_active'=>$pooja->is_active,'image'=>$pooja->image,'categories'=>$pooja->categories->pluck('id'),'pandits'=>$pooja->pandits->pluck('id'),'benefits'=>$pooja->benefits->pluck('title'),'includes'=>$pooja->includes->pluck('title')]) }}">
                                                Edit
                                            </button>
                                            <form action="{{ route('admin.poojas.destroy', $pooja) }}" method="POST" class="d-inline">
                                                @csrf @method('DELETE')
                                                <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="return confirm('Delete this pooja?')">Delete</button>
                                            </form>
                                        </td>
                                    </tr>
                                @empty
                                    <tr><td colspan="8" class="text-center py-5 text-muted">No poojas found.</td></tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                    <div class="p-3">{{ $poojas->links() }}</div>
                </div>
            </div>
        </div>
    </div>
</div>

{{-- ─── CREATE MODAL ─── --}}
<div class="modal fade" id="createPoojaModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form action="{{ route('admin.poojas.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-header bg-primary text-white border-0">
                    <h5 class="modal-title">🕯️ Create New Pooja</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-0">
                    <ul class="nav nav-tabs nav-justified border-bottom-0 bg-light-subtle" id="createPoojaTabs" role="tablist">
                        <li class="nav-item">
                            <a class="nav-link active fw-semibold py-3" id="create-general-tab" data-bs-toggle="tab" href="#create-general" role="tab">General Info</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3" id="create-details-tab" data-bs-toggle="tab" href="#create-details" role="tab">Pandits & Benefits</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3 text-primary" id="create-slots-tab" data-bs-toggle="tab" href="#create-slots" role="tab">📅 Availability & Slots</a>
                        </li>
                    </ul>

                    <div class="tab-content border-top p-4">
                        <div class="tab-pane fade show active" id="create-general" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold">Name <span class="text-danger">*</span></label>
                                    <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Satyanarayan Pooja" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Price (₹) <span class="text-danger">*</span></label>
                                    <input type="number" name="price" class="form-control rounded-pill" placeholder="1999" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label fw-semibold">Duration <span class="text-danger">*</span></label>
                                    <input type="text" name="duration" class="form-control rounded-pill" placeholder="minutes" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Temple / Location <span class="text-danger">*</span></label>
                                    <input type="text" name="temple_location" class="form-control rounded-pill" placeholder="e.g., Tirupati, Andhra Pradesh" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Description <span class="text-danger">*</span></label>
                                    <textarea name="description" class="form-control rounded-4" rows="3" placeholder="What is this pooja about?" required></textarea>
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
                                    <label class="form-label fw-semibold text-warning">Assign Pandit <span class="text-danger">*</span></label>
                                    <select name="pandit_ids[]" id="createPanditSelect" class="form-select rounded-pill" required>
                                        <option value="">Select Pandit...</option>
                                        @foreach($pandits as $pandit)
                                            <option value="{{ $pandit->id }}" data-creator-id="{{ $pandit->creator->id ?? '' }}">{{ ucfirst($pandit->name) }}</option>
                                        @endforeach
                                    </select>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold text-success">Benefits <span class="text-danger">*</span></label>
                                    <div id="createBenefits">
                                        <input type="text" name="benefits[]" class="form-control form-control-sm rounded-pill mb-2" placeholder="e.g., Removes obstacles" required>
                                    </div>
                                    <button type="button" onclick="addField('createBenefits','benefits[]')" class="btn btn-sm btn-outline-success rounded-pill">+ Add Benefit</button>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label fw-semibold text-info">What's Included <span class="text-danger">*</span></label>
                                    <div id="createIncludes">
                                        <input type="text" name="includes[]" class="form-control form-control-sm rounded-pill mb-2" placeholder="e.g., Prasad delivery" required>
                                    </div>
                                    <button type="button" onclick="addField('createIncludes','includes[]')" class="btn btn-sm btn-outline-info rounded-pill">+ Add Item</button>
                                </div>
                                <div class="col-12 mt-4 border-top pt-3">
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" name="is_active" value="1" id="createIsActive" checked>
                                        <label class="form-check-label fw-semibold" for="createIsActive">Active (visible to users)</label>
                                    </div>
                                    <p class="text-muted small mt-2">Slots can be managed in the next tab after clicking "Create Pooja".</p>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 3: Availability & Slots (for create) -->
                        <div class="tab-pane fade" id="create-slots" role="tabpanel">
                            <div id="createAvailabilitySection" style="display: none;">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <h6 class="fw-bold mb-0">Current Availabilities</h6>
                                    <button type="button" class="btn btn-sm btn-primary rounded-pill px-3" onclick="toggleNewAvailabilityForm('create')">
                                        + New Availability
                                    </button>
                                </div>

                                <!-- New Availability Form -->
                                <div id="create-newAvailabilityForm" class="bg-light p-3 rounded-4 mb-4" style="display: none;">
                                    <div class="row g-3">
                                        <div class="col-md-6">
                                            <label class="form-label small fw-bold">Date</label>
                                            <input type="date" id="create_slot_date" class="form-control form-control-sm rounded-pill" min="{{ date('Y-m-d') }}">
                                        </div>
                                        <div class="col-md-3">
                                            <label class="form-label small fw-bold">Start</label>
                                            <input type="time" id="create_slot_start" class="form-control form-control-sm rounded-pill" value="09:00">
                                        </div>
                                        <div class="col-md-3">
                                            <label class="form-label small fw-bold">End</label>
                                            <input type="time" id="create_slot_end" class="form-control form-control-sm rounded-pill" value="17:00">
                                        </div>
                                        <div class="col-md-12 text-end">
                                            <button type="button" class="btn btn-sm btn-secondary rounded-pill px-3 me-2" onclick="toggleNewAvailabilityForm('create')">Cancel</button>
                                            <button type="button" class="btn btn-sm btn-success rounded-pill px-3" id="create-saveAvailabilityBtn" onclick="saveNewAvailability('pooja', 'create')">Generate Slots</button>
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
                                        <tbody id="create-availabilityListBody">
                                            <tr><td colspan="5" class="text-center py-4 text-muted">No availabilities defined yet.</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div id="createPoojaFirstMessage" class="text-center py-5">
                                <i data-feather="lock" class="text-muted mb-3" width="48" height="48"></i>
                                <h5 class="fw-bold">Pooja Not Created Yet</h5>
                                <p class="text-muted">Fill out the general info and pandits, then click <strong>Create Pooja</strong> to manage slots.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" id="createPoojaSubmitBtn" class="btn btn-primary rounded-pill px-4">Create Pooja</button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- ─── EDIT MODAL ─── --}}
<div class="modal fade" id="editPoojaModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form id="editPoojaForm" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="modal-header bg-warning text-dark border-0">
                    <h5 class="modal-title">✏️ Edit Pooja</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-0">
                    <!-- Custom Tabs -->
                    <ul class="nav nav-tabs nav-justified border-bottom-0 bg-light-subtle" id="editPoojaTabs" role="tablist">
                        <li class="nav-item">
                            <a class="nav-link active fw-semibold py-3" id="edit-general-tab" data-bs-toggle="tab" href="#edit-general" role="tab">General Info</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3" id="edit-details-tab" data-bs-toggle="tab" href="#edit-details" role="tab">Pandits & Benefits</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link fw-semibold py-3 text-primary" id="edit-slots-tab" data-bs-toggle="tab" href="#edit-slots" role="tab">📅 Availability & Slots</a>
                        </li>
                    </ul>

                    <div class="tab-content border-top p-4">
                        <!-- Tab 1: General Info -->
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
                                    <label class="form-label fw-semibold">Temple / Location <span class="text-danger">*</span></label>
                                    <input type="text" name="temple_location" id="editLocation" class="form-control rounded-pill" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Description <span class="text-danger">*</span></label>
                                    <textarea name="description" id="editDescription" class="form-control rounded-4" rows="3" required></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label fw-semibold">Update Card Image</label>
                                    <div id="editImagePreview" class="mb-2"></div>
                                    <input type="file" name="image" class="form-control" accept="image/*">
                                </div>
                                <div class="col-12 mt-4">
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

                        <!-- Tab 2: Details & Pandits -->
                        <div class="tab-pane fade" id="edit-details" role="tabpanel">
                            <div class="row g-3">
                                <div class="col-12">
                                    <label class="form-label fw-semibold text-warning">Assign Pandit <span class="text-danger">*</span></label>
                                    <select name="pandit_ids[]" id="editPanditSelect" class="form-select rounded-pill" required>
                                        <option value="">Select Pandit...</option>
                                        @foreach($pandits as $pandit)
                                            <option value="{{ $pandit->id }}" data-creator-id="{{ $pandit->creator->id ?? '' }}">{{ ucfirst($pandit->name) }}</option>
                                        @endforeach
                                    </select>
                                    <small class="text-muted ps-2">This pandit will be assigned to the generated slots.</small>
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

                        <!-- Tab 3: Availability & Slots -->
                        <div class="tab-pane fade" id="edit-slots" role="tabpanel">
                            <div id="availabilitySection">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <h6 class="fw-bold mb-0">Current Availabilities</h6>
                                    <button type="button" class="btn btn-sm btn-primary rounded-pill px-3" onclick="toggleNewAvailabilityForm()">
                                        + New Availability
                                    </button>
                                </div>

                                <!-- New Availability Form (Hidden by default) -->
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
                                            <button type="button" class="btn btn-sm btn-success rounded-pill px-3" id="saveAvailabilityBtn" onclick="saveNewAvailability('pooja')">Generate Slots</button>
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
                                            <tr><td colspan="5" class="text-center py-4">Loading...</td></tr>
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
    let currentPoojaId = null;

    function addField(containerId, fieldName) {
        const container = document.getElementById(containerId);
        const input = document.createElement('input');
        input.type = 'text';
        input.name = fieldName;
        input.required = true;
        input.className = 'form-control form-control-sm rounded-pill mb-2';
        container.appendChild(input);
    }

    document.getElementById('editPoojaModal').addEventListener('show.bs.modal', function(e) {
        const pooja = JSON.parse(e.relatedTarget.getAttribute('data-pooja'));

        document.getElementById('editPoojaForm').action = `/admin/poojas/${pooja.id}`;
        document.getElementById('editName').value = pooja.name;
        document.getElementById('editPrice').value = pooja.price;
        document.getElementById('editDuration').value = pooja.duration ?? '';
        document.getElementById('editLocation').value = pooja.temple_location ?? '';
        document.getElementById('editDescription').value = pooja.description ?? '';
        document.getElementById('editIsActive').checked = !!pooja.is_active;

        // Image previews
        document.getElementById('editImagePreview').innerHTML = pooja.image
            ? `<img src="/storage/${pooja.image}" width="60" class="rounded border">` : '';

        // Categories
        document.querySelectorAll('.edit-category-cb').forEach(cb => {
            cb.checked = pooja.categories.includes(parseInt(cb.value));
        });

        // Pandit (Single Select)
        const panditSelect = document.getElementById('editPanditSelect');
        panditSelect.value = pooja.pandits.length > 0 ? pooja.pandits[0] : '';

        // Benefits
        const benefitsDiv = document.getElementById('editBenefits');
        benefitsDiv.innerHTML = '';
        (pooja.benefits ?? []).forEach(b => {
            const inp = document.createElement('input');
            inp.type = 'text'; inp.name = 'benefits[]'; inp.value = b; inp.required = true;
            inp.className = 'form-control form-control-sm rounded-pill mb-2';
            benefitsDiv.appendChild(inp);
        });

        // Includes
        const includesDiv = document.getElementById('editIncludes');
        includesDiv.innerHTML = '';
        (pooja.includes ?? []).forEach(inc => {
            const inp = document.createElement('input');
            inp.type = 'text'; inp.name = 'includes[]'; inp.value = inc; inp.required = true;
            inp.className = 'form-control form-control-sm rounded-pill mb-2';
            includesDiv.appendChild(inp);
        });

        // Load Availabilities
        currentPoojaId = pooja.id;
        loadAvailabilities('pooja', pooja.id);
        
        // Reset to first tab
        const firstTab = new bootstrap.Tab(document.getElementById('edit-general-tab'));
        firstTab.show();
    });

    document.getElementById('createPoojaModal').addEventListener('show.bs.modal', function() {
        currentPoojaId = null;
        const form = this.querySelector('form');
        form.reset();
        
        // Reset submit button
        const submitBtn = document.getElementById('createPoojaSubmitBtn');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Create Pooja';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        submitBtn.onclick = null;

        // Reset slot UI visibility
        document.getElementById('createPoojaFirstMessage').style.display = 'block';
        document.getElementById('createAvailabilitySection').style.display = 'none';
        
        // Reset tabs to first
        const firstTab = new bootstrap.Tab(document.getElementById('create-general-tab'));
        firstTab.show();

        // Clear benefit/include fields except first
        const benefitsDiv = document.getElementById('createBenefits');
        while (benefitsDiv.children.length > 1) benefitsDiv.removeChild(benefitsDiv.lastChild);
        
        const includesDiv = document.getElementById('createIncludes');
        while (includesDiv.children.length > 1) includesDiv.removeChild(includesDiv.lastChild);

        // Clear availability list
        document.getElementById('create-availabilityListBody').innerHTML = '<tr><td colspan="5" class="text-center py-4 text-muted">No availabilities defined yet.</td></tr>';
    });

    // ─── AVAILABILITY AJAX HELPERS ───

    // Handle Create Pooja form submission via AJAX
    document.querySelector('#createPoojaModal form').addEventListener('submit', async function(e) {
        if (currentPoojaId) return; // Already created, standard submit might happen if we aren't careful, but we want to prevent it.
        
        e.preventDefault();
        const form = e.target;
        const submitBtn = document.getElementById('createPoojaSubmitBtn');
        const formData = new FormData(form);

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Creating...';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json'
                }
            });

            const result = await response.json();
            if (response.ok) {
                currentPoojaId = result.pooja.id;
                
                // Show slots UI
                document.getElementById('createPoojaFirstMessage').style.display = 'none';
                document.getElementById('createAvailabilitySection').style.display = 'block';
                
                // Switch to slots tab
                const slotsTab = new bootstrap.Tab(document.getElementById('create-slots-tab'));
                slotsTab.show();

                // Update UI state
                submitBtn.innerHTML = 'Pooja Created';
                submitBtn.classList.replace('btn-primary', 'btn-success');
                // We keep the button disabled to prevent duplicate creation, 
                // but maybe we want to allow "Finishing" the modal?
                submitBtn.onclick = () => window.location.reload(); 
            } else {
                alert(result.message || 'Error creating pooja.');
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Create Pooja';
            }
        } catch (error) {
            console.error(error);
            alert('Failed to create pooja. Check console.');
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Create Pooja';
        }
    });

    document.getElementById('createPoojaModal').addEventListener('hidden.bs.modal', function() {
        if (currentPoojaId) {
            window.location.reload(); // Reload to show the new pooja in the list
        }
    });

    function toggleNewAvailabilityForm(prefix = 'edit') {
        const id = prefix === 'create' ? 'create-newAvailabilityForm' : 'newAvailabilityForm';
        const form = document.getElementById(id);
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    }

    async function loadAvailabilities(type, id, prefix = 'edit') {
        const tbodyId = prefix === 'create' ? 'create-availabilityListBody' : 'availabilityListBody';
        const tbody = document.getElementById(tbodyId);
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
                            <button type="button" class="btn btn-sm btn-link text-danger p-0" onclick="deleteAvailability(${item.id}, '${prefix}')">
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

    async function saveNewAvailability(type, prefix = 'edit') {
        const selectId = prefix === 'create' ? 'createPanditSelect' : 'editPanditSelect';
        const dateId = prefix === 'create' ? 'create_slot_date' : 'slot_date';
        const startId = prefix === 'create' ? 'create_slot_start' : 'slot_start';
        const endId = prefix === 'create' ? 'create_slot_end' : 'slot_end';
        const btnId = prefix === 'create' ? 'create-saveAvailabilityBtn' : 'saveAvailabilityBtn';

        const panditSelect = document.getElementById(selectId);
        const selectedOption = panditSelect.options[panditSelect.selectedIndex];
        const creatorId = selectedOption?.dataset.creatorId || panditSelect.value;
        
        if (!creatorId) {
            alert('Please select a pandit in the "Pandits & Benefits" tab first.');
            return;
        }

        const date = document.getElementById(dateId).value;
        const start = document.getElementById(startId).value;
        const end = document.getElementById(endId).value;

        if (!date || !start || !end) {
            alert('Please fill all availability fields.');
            return;
        }

        const btn = document.getElementById(btnId);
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
                    creator_id: creatorId,
                    service_type: type,
                    service_id: currentPoojaId,
                    date: date,
                    start_time: start,
                    end_time: end,
                    slot_duration_minutes: 60
                })
            });

            const result = await response.json();
            if (response.ok) {
                toggleNewAvailabilityForm(prefix);
                loadAvailabilities(type, currentPoojaId, prefix);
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

    async function deleteAvailability(id, prefix = 'edit') {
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
                loadAvailabilities('pooja', currentPoojaId, prefix);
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
