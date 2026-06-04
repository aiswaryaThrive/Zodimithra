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
                                                    <span class="text-muted small">{{ $booking->service->name ?? 'General Session' }}</span>
                                                </td>
                                                <td>{{ $booking->scheduled_at->format('M d, Y h:i A') }}</td>
                                                <td><span class="fw-bold">₹{{ number_format($booking->amount, 2) }}</span></td>
                                                <td>
                                                    <span class="badge @if($booking->status == 'completed') bg-success @elseif($booking->status == 'cancelled') bg-danger @else bg-primary @endif">
                                                        {{ ucfirst($booking->status) }}
                                                    </span>
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group">
                                                        <button class="btn btn-sm btn-outline-warning rounded-start-pill edit-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editBookingModal"
                                                            data-booking="{{ json_encode($booking) }}">
                                                            <i data-feather="edit" width="16"></i>
                                                        </button>
                                                        <form action="{{ route('admin.bookings.destroy', $booking->id) }}" method="POST" class="d-inline">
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
                                                <td colspan="8" class="text-center py-5 text-muted">No bookings found.</td>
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
                    @csrf @method('PUT')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title text-white">Update Booking</h5>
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
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Scheduled time</label>
                            <input type="datetime-local" id="editScheduledAt" name="scheduled_at" class="form-control rounded-pill" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Admin Notes</label>
                            <textarea name="notes" id="editNotes" class="form-control rounded-4" rows="3"></textarea>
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
                    const data = JSON.parse(event.relatedTarget.getAttribute('data-booking'));
                    document.getElementById('editStatus').value = data.status;
                    document.getElementById('editNotes').value = data.notes || '';
                    
                    // Format datetime local string
                    const date = new Date(data.scheduled_at);
                    const formatted = date.toISOString().slice(0, 16);
                    document.getElementById('editScheduledAt').value = formatted;

                    document.getElementById('editForm').action = `/admin/bookings/${data.id}`;
                });
            });
        </script>
    @endpush
@endsection
