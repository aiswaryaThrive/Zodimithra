@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">

        @if ($errors->any())
            <div class="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
                <strong>Validation Error!</strong>
                <ul class="mb-0 mt-2">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        @endif

        <!-- Services Table -->
        <div class="card bg-white rounded-10 border-0 shadow-sm">
            <div class="card-body p-0">
                <div class="d-flex justify-content-between align-items-center p-4">
                    <h4 class="card-title mb-0">All Sessions</h4>
                    <button class="btn btn-primary text-white" data-bs-toggle="modal" data-bs-target="#createLiveSessionModal">
                        <i class="ri-add-line me-1"></i> Add New Session
                    </button>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover mb-0">
                        <thead class="bg-light">
                            <tr>
                                <th class="ps-4">Title</th>
                                        <th>Date & Time</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th class="text-end pe-4">Actions</th>
                            </tr>
                        </thead>


                        <tbody>
@forelse($sessions as $session)
    <tr>

     <!-- Title -->
<td class="ps-4 fw-semibold">
    {{ $session->title }}
</td>

<!-- Date & Time -->
<td>
    <div class="text-muted">
        {{ $session->start_time ? $session->start_time->format('d M Y') : '—' }}
    </div>
    <small class="text-muted">
        {{ $session->start_time ? $session->start_time->format('h:i A') : '—' }}
    </small>
</td>

        <!-- Description -->
        <td>
            <p class="mb-0 line-clamp-2">
                {{ $session->description ?? '—' }}
            </p>
        </td>

        <!-- Status -->
        <td>
            @if($session->is_paid)
                <span class="badge bg-success">Paid</span>
            @else
                <span class="badge bg-secondary">Free</span>
            @endif
        </td>

        <!-- Created By -->
        <td>
            {{ $session->creator->name ?? '—' }}
        </td>

        <td class="text-end pe-4">
            <button class="btn btn-sm btn-outline-primary rounded-5 mb-2 px-3"
                data-bs-toggle="modal" 
                data-bs-target="#editLiveSessionModal"
                data-session="{{ json_encode($session) }}">
                Edit
            </button>
            <form action="{{ route('livesessions.destroy', $session->id) }}"
                  method="POST"
                  class="d-inline">
                @csrf
                @method('DELETE')
                <button class="btn btn-sm btn-outline-danger rounded-5"
                        onclick="return confirm('Delete this session?')">
                    Delete
                </button>
            </form>
        </td>
    </tr>
@empty
    <tr>
        <td colspan="6" class="text-center py-5">
            <div class="mb-3">
                <i class="ri-briefcase-line text-muted" style="font-size:64px;"></i>
            </div>
            <h5 class="text-muted mb-2">No Sessions Found</h5>
            <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createLiveSessionModal">
                <i class="ri-add-line me-1"></i> Create Session
            </button>
        </td>
    </tr>
@endforelse
</tbody>

                    </table>
                </div>
             
            </div>
        </div>
    </div>
</div>

<!-- Create Modal -->
@include('admin.livesessions.partials.create')

<!-- Edit Modal -->
@include('admin.livesessions.partials.edit')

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
    const editModal = document.getElementById('editLiveSessionModal');
    if (editModal) {
        editModal.addEventListener('show.bs.modal', function (event) {
            const button = event.relatedTarget;
            const session = JSON.parse(button.getAttribute('data-session'));
            
            // Set form action
            document.getElementById('editLiveSessionForm').action = `/live-sessions-astrologers/${session.id}`;
            
            // Populate fields
            document.getElementById('editTitle').value = session.title;
            document.getElementById('editAuthorId').value = session.author_id || '';
            document.getElementById('editStartTime').value = session.start_time ? session.start_time.substring(0, 16) : '';
            document.getElementById('editEndTime').value = session.end_time ? session.end_time.substring(0, 16) : '';
            document.getElementById('editPrice').value = session.price || 0;
            document.getElementById('editDescription').value = session.description || '';
            document.getElementById('editIsPaid').checked = session.is_paid == 1;

            // Thumbnail hint
            const currentThumb = document.getElementById('currentThumb');
            currentThumb.innerHTML = session.thumbnail
                ? `<img src="/storage/${session.thumbnail}" width="80" class="rounded shadow-sm">`
                : '<small class="text-muted">No thumbnail</small>';
        });
    }
});
</script>
@endpush
