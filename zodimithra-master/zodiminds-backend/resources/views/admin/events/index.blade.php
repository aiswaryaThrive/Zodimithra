@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="container-fluid">

            @if (session('success'))
                <div class="alert alert-success alert-dismissible fade show mb-4" role="alert">
                    {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            @endif

            <!-- Events Table -->
            <div class="card bg-white rounded-10 border-0 shadow-sm">
                <div class="card-body p-0">
                    <div class="d-flex justify-content-between align-items-center p-4">
                        <h4 class="card-title mb-0">Events Management</h4>
                        <a href="{{ route('events.create') }}" class="btn btn-primary text-white">
                            <i class="ri-add-line me-1"></i> Add Event
                        </a>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover mb-0">
                            <thead class="bg-light">
                                <tr>
                                    <th class="ps-4">Title</th>
                                    <th>Date</th>
                                    <th>User</th>
                                    <th class="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($events as $event)
                                    <tr>
                                        <td class="ps-4">
                                            <div class="d-flex align-items-center">
                                                <div class="rounded me-3 bg-light d-flex align-items-center justify-content-center"
                                                    style="width:40px;height:40px;">
                                                    <i class="ri-calendar-line text-muted"></i>
                                                </div>
                                                <div>
                                                    <h6 class="mb-0 fw-bold">{{ $event->title }}</h6>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{{ \Carbon\Carbon::parse($event->date)->format('M d, Y') }}</td>
                                        <td>{{ $event->user ? $event->user->name : 'N/A' }}</td>
                                        <td class="text-end pe-4">
                                            <div class="btn-group" role="group">
                                                <a href="{{ route('events.edit', $event->id) }}"
                                                    class="btn btn-sm btn-outline-warning rounded-start-pill">
                                                    <i data-feather="edit" width="16"></i>
                                                </a>
                                                <form action="{{ route('events.destroy', $event->id) }}" method="POST">
                                                    @csrf
                                                    @method('DELETE')
                                                    <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill"
                                                        onclick="return confirm('Are you sure you want to delete this event?')">
                                                        <i data-feather="trash-2" width="16"></i>
                                                    </button>
                                                </form>
                                            </div>
                                        </td>
                                    </tr>
                                @empty
                                    <tr>
                                        <td colspan="4" class="text-center py-5">
                                            <div class="mb-3"><i class="ri-calendar-line text-muted"
                                                    style="font-size:64px;"></i></div>
                                            <h5 class="text-muted mb-2">No Events Found</h5>
                                            <a href="{{ route('events.create') }}" class="btn btn-primary">
                                                <i class="ri-add-line me-1"></i> Create Event
                                            </a>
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
@endsection

@push('scripts')
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            if (typeof feather !== 'undefined') { feather.replace(); }
        });
    </script>
@endpush