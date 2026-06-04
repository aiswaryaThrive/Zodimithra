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

                <div class="card shadow-lg border-0 mb-4">
                    <div class="card-body p-4 d-flex align-items-center justify-content-between">
                        <div>
                            <h4 class="fw-bold mb-1">📅 Services Availability Management </h4>
                            <p class="text-muted mb-0">Overview of all service slots across E-Pooja, Vastu, and Healing Sessions.</p>
                        </div>
                        <div class="d-flex gap-2">
                           <button class="btn btn-primary rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#quickAvailabilityModal">
                                <i data-feather="plus" class="me-1" width="16"></i> Quick Add Slots
                            </button>
                        </div>
                    </div>
                </div>

                <div class="card shadow-sm border-0">
                    <div class="card-body p-0">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th class="ps-4">Expert / Pandit</th>
                                        <th>Service Type</th>
                                        <th>Date</th>
                                        <th>Time Window</th>
                                        <th>Total Slots</th>
                                        <th>Booked</th>
                                        <th class="text-end pe-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @forelse($availabilities as $item)
                                        <tr>
                                            <td class="ps-4">
                                                <div class="fw-bold text-dark">{{ $item->creator?->name ?? '—' }}</div>
                                                <small class="text-muted">Expert ID: {{ $item->creator_id }}</small>
                                            </td>
                                            <td>
                                                <span class="badge bg-{{ $item->service_type == 'pooja' ? 'sun' : ($item->service_type == 'vastu' ? 'primary' : 'success') }} rounded-pill text-capitalize px-3">
                                                    {{ $item->service_type }}
                                                </span>
                                            </td>
                                            <td class="fw-medium">{{ $item->date->format('d M Y') }}</td>
                                            <td>{{ $item->start_time }} - {{ $item->end_time }}</td>
                                            <td><span class="badge bg-light text-dark border">{{ $item->slots_count }} slots</span></td>
                                            <td>
                                                <span class="badge bg-{{ $item->booked_slots_count > 0 ? 'warning' : 'success' }} opacity-75">
                                                    {{ $item->booked_slots_count }} Booked
                                                </span>
                                            </td>
                                            <td class="text-end pe-4">
                                                <button class="btn btn-sm btn-outline-primary rounded-pill px-3 me-1" 
                                                        onclick="openEditAvailability({{ $item->id }}, '{{ $item->date->format('Y-m-d') }}', '{{ \Carbon\Carbon::parse($item->start_time)->format('H:i') }}', '{{ \Carbon\Carbon::parse($item->end_time)->format('H:i') }}', {{ $item->booked_slots_count }})" 
                                                        data-bs-toggle="modal" data-bs-target="#editAvailabilityModal">
                                                    <i data-feather="edit-2" width="14"></i>
                                                </button>
                                                <form action="{{ route('admin.service-availabilities.ajax.destroy', $item) }}" method="POST" class="d-inline">
                                                    @csrf @method('DELETE')
                                                    <button class="btn btn-sm btn-outline-danger rounded-pill px-3" onclick="return confirm('Delete this availability and its slots?')">
                                                        <i data-feather="trash-2" width="14"></i>
                                                    </button>
                                                </form>
                                            </td>
                                        </tr>
                                    @empty
                                        <tr><td colspan="7" class="text-center py-5 text-muted">No availability records found.</td></tr>
                                    @endforelse
                                </tbody>
                            </table>
                        </div>
                        <div class="p-3">{{ $availabilities->links() }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

{{-- Quick Availability Modal --}}
<div class="modal fade" id="quickAvailabilityModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content rounded-4 border-0 shadow-lg">
            <form action="{{ route('admin.service-availabilities.ajax.store') }}" method="POST" id="quickAvailForm">
                @csrf
                <div class="modal-header border-0 bg-primary text-white">
                    <h5 class="modal-title fw-bold">Generate Service Slots</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-12">
                            <label class="form-label small fw-bold">Service Type</label>
                            <select name="service_type" id="quick_service_type" class="form-select rounded-pill" required>
                                <option value="">Select Type...</option>
                                <option value="pooja">E-Pooja</option>
                                <option value="vastu">Vastu Shastra</option>
                                <option value="healing">Healing Services</option>
                            </select>
                        </div>
                        <div class="col-12">
                            <label class="form-label small fw-bold">Service</label>
                            <select name="service_id" id="quick_service_id" class="form-select rounded-pill" required disabled>
                                <option value="">Select Service...</option>
                            </select>
                        </div>
                        <div class="col-12">
                            <label class="form-label small fw-bold">Host</label>
                            <select name="creator_id" id="quick_host_id" class="form-select rounded-pill" required disabled>
                                <option value="">Select Host...</option>
                            </select>
                        </div>
                        <div class="col-6">
                            <label class="form-label small fw-bold">Date</label>
                            <input type="date" name="date" class="form-control rounded-pill" min="{{ date('Y-m-d') }}" required>
                        </div>
                        <div class="col-3">
                            <label class="form-label small fw-bold">Start Time</label>
                            <input type="time" name="start_time" class="form-control rounded-pill" value="09:00" required>
                        </div>
                        <div class="col-3">
                            <label class="form-label small fw-bold">End Time</label>
                            <input type="time" name="end_time" class="form-control rounded-pill" value="17:00" required>
                        </div>
                        <div class="col-12" id="duration_container" style="display: none;">
                            <label class="form-label small fw-bold">Slot Duration (Minutes)</label>
                            <input type="number" name="slot_duration_minutes" id="quick_slot_duration_minutes" class="form-control rounded-pill" value="60" required>
                            <small class="text-muted ps-2">Specify the duration for each healing session slot.</small>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0 pb-4">
                    <button type="button" class="btn btn-link text-muted me-auto" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary rounded-pill px-5 fw-bold shadow-sm" id="btnGenSlots">Generate Slots</button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- Edit Availability Modal --}}
<div class="modal fade" id="editAvailabilityModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content rounded-4 border-0 shadow-lg">
            <form action="" method="POST" id="editAvailForm">
                @csrf
                @method('PUT')
                <div class="modal-header border-0 bg-primary text-white">
                    <h5 class="modal-title fw-bold">Edit Availability</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div id="editWarning" class="alert alert-warning d-none mb-3">
                        <i data-feather="alert-triangle" width="16"></i> Cannot edit because some slots are already booked. Remove the bookings first or delete and recreate.
                    </div>
                    <div class="row g-3">
                        <div class="col-12">
                            <label class="form-label small fw-bold">Date</label>
                            <input type="date" name="date" id="edit_date" class="form-control rounded-pill" min="{{ date('Y-m-d') }}" required>
                        </div>
                        <div class="col-6">
                            <label class="form-label small fw-bold">Start Time</label>
                            <input type="time" name="start_time" id="edit_start_time" class="form-control rounded-pill" required>
                        </div>
                        <div class="col-6">
                            <label class="form-label small fw-bold">End Time</label>
                            <input type="time" name="end_time" id="edit_end_time" class="form-control rounded-pill" required>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0 pb-4">
                    <button type="button" class="btn btn-link text-muted me-auto" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary rounded-pill px-5 fw-bold shadow-sm" id="btnUpdateSlots">Update Options</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const poojas = @json($poojas);
    const vastus = @json($vastus);
    const healingServices = @json($healingServices ?? []);
    
    const typeSelect = document.getElementById('quick_service_type');
    const serviceSelect = document.getElementById('quick_service_id');
    const hostSelect = document.getElementById('quick_host_id');

    typeSelect.addEventListener('change', function() {
        // Clear children
        serviceSelect.innerHTML = '<option value="">Select Service...</option>';
        hostSelect.innerHTML = '<option value="">Select Host...</option>';
        hostSelect.disabled = true;

        const val = this.value;
        if (!val) {
            serviceSelect.disabled = true;
            return;
        }

        let data = poojas;
        if (val === 'vastu') data = vastus;
        if (val === 'healing') data = healingServices;

        data.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.id;
            opt.textContent = item.name;
            serviceSelect.appendChild(opt);
        });
        
        serviceSelect.disabled = false;

        // Show/hide duration field for healing
        const durationContainer = document.getElementById('duration_container');
        if (val === 'healing') {
            durationContainer.style.display = 'block';
            document.getElementById('quick_slot_duration_minutes').required = true;
        } else {
            durationContainer.style.display = 'none';
            document.getElementById('quick_slot_duration_minutes').required = false;
        }
    });

    serviceSelect.addEventListener('change', function() {
        hostSelect.innerHTML = '<option value="">Select Host...</option>';
        
        const typeVal = typeSelect.value;
        const serviceId = parseInt(this.value);
        if (!serviceId) {
            hostSelect.disabled = true;
            return;
        }

        let data = poojas;
        if (typeVal === 'vastu') data = vastus;
        if (typeVal === 'healing') data = healingServices;

        const service = data.find(item => item.id === serviceId);
        
        if (service && service.hosts) {
            service.hosts.forEach(h => {
                const opt = document.createElement('option');
                opt.value = h.id;
                opt.textContent = h.name;
                hostSelect.appendChild(opt);
            });
        }
        
        hostSelect.disabled = false;
    });
});

function openEditAvailability(id, date, start, end, bookedCount) {
    const form = document.getElementById('editAvailForm');
    form.action = `/admin/service-availabilities/${id}`;
    
    document.getElementById('edit_date').value = date;
    document.getElementById('edit_start_time').value = start;
    document.getElementById('edit_end_time').value = end;

    const btn = document.getElementById('btnUpdateSlots');
    const warning = document.getElementById('editWarning');
    
    if (bookedCount > 0) {
        warning.classList.remove('d-none');
        btn.disabled = true;
        document.getElementById('edit_date').disabled = true;
        document.getElementById('edit_start_time').disabled = true;
        document.getElementById('edit_end_time').disabled = true;
    } else {
        warning.classList.add('d-none');
        btn.disabled = false;
        document.getElementById('edit_date').disabled = false;
        document.getElementById('edit_start_time').disabled = false;
        document.getElementById('edit_end_time').disabled = false;
    }
}
</script>

<style>
    .bg-sun { background-color: #ff9800; color: #fff; }
</style>
@endsection
