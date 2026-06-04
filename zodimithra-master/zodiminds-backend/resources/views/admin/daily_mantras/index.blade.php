@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="container-fluid">
            <!-- Header -->
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
                <h3 class="mb-0">Daily Mantras Management</h3>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb align-items-center mb-0 lh-1">
                        <li class="breadcrumb-item">
                            <a href="{{ route('dashboard') }}" class="d-flex align-items-center text-decoration-none">
                                <i class="ri-home-8-line fs-15 text-primary me-1"></i>
                                <span class="text-body fs-14 hover">Dashboard</span>
                            </a>
                        </li>
                        <li class="breadcrumb-item active" aria-current="page">
                            <span class="text-secondary">Daily Mantras</span>
                        </li>
                    </ol>
                </nav>
            </div>

            @if(session('success'))
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            @endif

            @if($errors->any())
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                    <ul class="mb-0">
                        @foreach($errors->all() as $error)
                            <li>{{ $error }}</li>
                        @endforeach
                    </ul>
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            @endif

            <!-- Stats -->
            <div class="row mb-4">
                <div class="col-xl-6 col-md-6 mb-3">
                    <div class="card border-0 bg-primary bg-opacity-10">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h4 class="fw-bold text-primary mb-0">{{ $totalMantras }}/7</h4>
                                <span class="text-muted">Days Configured</span>
                            </div>
                            <i class="ri-music-2-line fs-2 text-primary"></i>
                        </div>
                    </div>
                </div>
                <div class="col-xl-6 col-md-6 mb-3">
                    <div class="card border-0 bg-{{ $totalMantras === 7 ? 'success' : 'warning' }} bg-opacity-10">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h4 class="fw-bold text-{{ $totalMantras === 7 ? 'success' : 'warning' }} mb-0">{{ 7 - $totalMantras }}</h4>
                                <span class="text-muted">Days Missing</span>
                            </div>
                            <i class="ri-calendar-event-line fs-2 text-{{ $totalMantras === 7 ? 'success' : 'warning' }}"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Weekly Schedule -->
            <div class="card bg-white rounded-10 border-0 shadow-sm">
                <div class="card-body p-0">
                    <div class="d-flex justify-content-between align-items-center p-4">
                        <div>
                            <h4 class="card-title mb-1">Weekly Mantra Schedule</h4>
                            <p class="text-muted small mb-0">Upload one mantra per day. They play on a weekly loop automatically.</p>
                        </div>
                    </div>
                    <div class="table-responsive p-4 pt-0">
                        <table class="table table-hover mb-0">
                            <thead class="bg-light">
                                <tr>
                                    <th style="width: 130px;">Day</th>
                                    <th>Title</th>
                                    <th style="width: 110px;">Duration</th>
                                    <th style="width: 90px;">Status</th>
                                    <th class="text-end" style="width: 160px;">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($days as $dayNum => $dayName)
                                    @php $mantra = $mantras->get($dayNum); @endphp
                                    <tr>
                                        <td class="fw-semibold align-middle">
                                            <i class="ri-calendar-line me-1 text-primary"></i>{{ $dayName }}
                                        </td>
                                        <td class="align-middle">
                                            @if($mantra)
                                                <div class="d-flex align-items-center">
                                                    @if($mantra->thumbnail)
                                                        <img src="{{ asset('storage/' . $mantra->thumbnail) }}" alt="" class="rounded me-2" style="width: 40px; height: 40px; object-fit: cover;">
                                                    @else
                                                        <div class="rounded me-2 bg-light d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                                            <i class="ri-image-line text-muted"></i>
                                                        </div>
                                                    @endif
                                                    {{ $mantra->title }}
                                                </div>
                                            @else
                                                <span class="text-muted fst-italic">No mantra uploaded</span>
                                            @endif
                                        </td>
                                        <td class="align-middle">
                                            @if($mantra?->duration)
                                                <span class="text-muted">{{ $mantra->duration }}s</span>
                                            @else
                                                <span class="text-muted">—</span>
                                            @endif
                                        </td>
                                        <td class="align-middle">
                                            @if($mantra)
                                                <span class="badge bg-success-subtle text-success">Uploaded</span>
                                            @else
                                                <span class="badge bg-warning-subtle text-warning">Missing</span>
                                            @endif
                                        </td>
                                        <td class="text-end align-middle">
                                            @if($mantra)
                                                <div class="btn-group btn-group-sm">
                                                    <button class="btn btn-outline-primary"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#editMantraModal"
                                                        data-mantra="{{ json_encode($mantra) }}"
                                                        data-dayname="{{ $dayName }}">
                                                        <i class="ri-edit-line me-1"></i>Edit
                                                    </button>
                                                    <form action="{{ route('daily-mantras.destroy', $mantra->id) }}" method="POST" class="d-inline">
                                                        @csrf
                                                        @method('DELETE')
                                                        <button type="submit"
                                                            onclick="return confirm('Delete {{ $dayName }} mantra?')"
                                                            class="btn btn-outline-danger">
                                                            <i class="ri-delete-bin-line"></i>
                                                        </button>
                                                    </form>
                                                </div>
                                            @else
                                                <button class="btn btn-sm btn-primary text-white"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#createMantraModal"
                                                    data-day="{{ $dayNum }}"
                                                    data-dayname="{{ $dayName }}">
                                                    <i class="ri-upload-line me-1"></i>Upload
                                                </button>
                                            @endif
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Modal -->
    @include('admin.daily_mantras.partials.create')

    <!-- Edit Modal -->
    @include('admin.daily_mantras.partials.edit')

@endsection

@push('scripts')
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            // Pre-fill day when opening create modal
            const createModal = document.getElementById('createMantraModal');
            if (createModal) {
                createModal.addEventListener('show.bs.modal', function (event) {
                    const trigger = event.relatedTarget;
                    const day = trigger.getAttribute('data-day');
                    const dayName = trigger.getAttribute('data-dayname');

                    document.getElementById('createMantraDayOfWeek').value = day;
                    document.getElementById('createMantraModalDayLabel').textContent = dayName;
                });

                // Reset form on close
                createModal.addEventListener('hidden.bs.modal', function () {
                    createModal.querySelector('form').reset();
                });
            }

            // Pre-fill edit modal
            const editModal = document.getElementById('editMantraModal');
            if (editModal) {
                editModal.addEventListener('show.bs.modal', function (event) {
                    const trigger = event.relatedTarget;
                    const mantra = JSON.parse(trigger.getAttribute('data-mantra'));
                    const dayName = trigger.getAttribute('data-dayname');

                    document.getElementById('editMantraModalDayLabel').textContent = dayName;
                    document.getElementById('editMantraDayOfWeek').value = mantra.day_of_week;
                    document.getElementById('editMantraTitle').value = mantra.title;
                    document.getElementById('editMantraDescription').value = mantra.description || '';
                    document.getElementById('editMantraTranscript').value = mantra.transcript || '';
                    document.getElementById('editMantraDuration').value = mantra.duration || '';

                    const currentAudioLink = document.getElementById('currentAudioLink');
                    if (currentAudioLink && mantra.audio_url) {
                        currentAudioLink.href = '/storage/' + mantra.audio_url;
                    }

                    const currentThumbnailContainer = document.getElementById('currentThumbnailContainer');
                    const currentThumbnailPreview = document.getElementById('currentThumbnailPreview');
                    if (mantra.thumbnail) {
                        currentThumbnailPreview.src = '/storage/' + mantra.thumbnail;
                        currentThumbnailContainer.classList.remove('d-none');
                    } else {
                        currentThumbnailContainer.classList.add('d-none');
                    }

                    document.getElementById('editMantraForm').action = `/daily-mantras/${mantra.id}`;
                });

                // Reset form on close
                editModal.addEventListener('hidden.bs.modal', function () {
                    editModal.querySelector('form').reset();
                });
            }
        });
    </script>
@endpush
