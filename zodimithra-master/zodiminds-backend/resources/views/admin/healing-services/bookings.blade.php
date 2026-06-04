@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4 d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Healing Sessions</h2>
                                <p class="text-muted mb-0">Monitor and manage all healer-customer bookings</p>
                            </div>
                        </div>
                    </div>

                    @if(session('success'))
                        <div class="alert alert-success">{{ session('success') }}</div>
                    @endif

                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th>ID</th>
                                            <th>Customer</th>
                                            <th>Healer</th>
                                            <th>Service</th>
                                            <th>Scheduled At</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($bookings as $booking)
                                            <tr>
                                                <td>#{{ $booking->id }}</td>
                                                <td>
                                                    <span class="fw-semibold">{{ $booking->user->name ?? 'Unknown' }}</span>
                                                </td>
                                                <td>
                                                    <span class="badge bg-light-info text-info">{{ $booking->creator->name ?? 'Unknown Healer' }}</span>
                                                </td>
                                                <td>
                                                    <span class="text-muted small">{{ $booking->healingService->name ?? 'General Session' }}</span>
                                                </td>
                                                <td>
                                                     @if($booking->slot)
                                                         {{ \Carbon\Carbon::parse($booking->slot->date)->format('M d, Y') }} 
                                                         <br> 
                                                         <small class="text-muted">{{ \Carbon\Carbon::parse($booking->slot->start_time)->format('h:i A') }}</small>
                                                     @else
                                                         {{ $booking->booking_date->format('M d, Y h:i A') }}
                                                     @endif
                                                </td>
                                                <td><span class="fw-bold">₹{{ number_format($booking->amount, 2) }}</span></td>
                                                <td>
                                                    <span class="badge @if($booking->status == 'completed') bg-success @elseif($booking->status == 'cancelled') bg-danger @else bg-primary @endif">
                                                        {{ ucfirst($booking->status) }}
                                                    </span>
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group">
                                                        <button class="btn btn-sm btn-outline-warning rounded-pill edit-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editBookingModal"
                                                            data-booking="{{ json_encode($booking) }}">
                                                            <i data-feather="edit" width="16"></i> Edit Status
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="9" class="text-center py-5 text-muted">No bookings found.</td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            <div class="mt-4">
                                {{ $bookings->links() }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Edit Booking Modal -->
    <div class="modal fade" id="editBookingModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form id="editForm" method="POST">
                    @csrf @method('PATCH')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title text-white">Update Booking Status</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Status</label>
                            <select name="status" id="editStatus" class="form-select rounded-pill">
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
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
                const editModal = document.getElementById('editBookingModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const button = event.relatedTarget;
                    const data = JSON.parse(button.getAttribute('data-booking'));
                    
                    document.getElementById('editStatus').value = data.status;
                    document.getElementById('editForm').action = `/admin/healing-bookings/${data.id}/status`;
                });
            });
        </script>
    @endpush
@endsection
