@extends('layouts.app')

@section('content')
<div class="page-wrapper">
<div class="page-breadcrumb">
    <div class="row">
        <div class="col-12">
            @if(session('success'))
                <div class="alert alert-success alert-dismissible fade show border-0 shadow-sm rounded-4 mb-4" role="alert">
                    {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            @endif

            <div class="card shadow-lg border-0 mb-4">
                <div class="card-body p-4 d-flex align-items-center justify-content-between">
                    <div>
                        <h4 class="fw-bold mb-1">📅 Numerology Bookings</h4>
                        <p class="text-muted mb-0">Track and manage all numerology session bookings.</p>
                    </div>
                    <a href="{{ route('admin.numerology.index') }}" class="btn btn-outline-primary rounded-pill px-4">
                        ← Back to Services
                    </a>
                </div>
            </div>

            <div class="card shadow-sm border-0">
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th class="ps-4">#</th>
                                    <th>User</th>
                                    <th>Service</th>
                                    <th>Expert</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th class="text-end pe-4">Update Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($bookings as $booking)
                                    <tr>
                                        <td class="ps-4 text-muted small">{{ $booking->id }}</td>
                                        <td>{{ $booking->user?->name ?? '—' }}<br><small class="text-muted">{{ $booking->user?->phone }}</small></td>
                                        <td class="fw-semibold">{{ ucfirst($booking->service?->name) }}</td>
                                        <td>{{ ucfirst($booking->expert?->name) ?? '—' }}</td>
                                        <td>{{ $booking->booking_date?->format('d M Y, h:i A') }}</td>
                                        <td class="fw-semibold text-success">₹{{ number_format($booking->amount) }}</td>
                                        <td>
                                            @php
                                                $colors = ['pending' => 'warning', 'confirmed' => 'info', 'completed' => 'success', 'cancelled' => 'danger'];
                                            @endphp
                                            <span class="badge bg-{{ $colors[$booking->status] ?? 'secondary' }} rounded-pill text-capitalize">{{ $booking->status }}</span>
                                        </td>
                                        <td class="text-end pe-4">
                                            <form action="{{ route('admin.numerology-bookings.status', $booking) }}" method="POST" class="d-inline-flex align-items-center gap-2">
                                                @csrf @method('PATCH')
                                                <select name="status" class="form-select form-select-sm rounded-pill" style="width:140px;">
                                                    <option value="pending"   @selected($booking->status == 'pending')>Pending</option>
                                                    <option value="confirmed" @selected($booking->status == 'confirmed')>Confirmed</option>
                                                    <option value="completed" @selected($booking->status == 'completed')>Completed</option>
                                                    <option value="cancelled" @selected($booking->status == 'cancelled')>Cancelled</option>
                                                </select>
                                                <button class="btn btn-sm btn-primary rounded-pill px-3">Update</button>
                                            </form>
                                        </td>
                                    </tr>
                                @empty
                                    <tr><td colspan="8" class="text-center py-5 text-muted">No bookings yet.</td></tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                    <div class="p-3">{{ $bookings->links() }}</div>
                </div>
            </div>
        </div>
    </div>
</div>
</div>
@endsection
