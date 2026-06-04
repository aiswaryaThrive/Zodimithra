@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="container-fluid">
            <!-- Header -->
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
                <h3 class="mb-0">Astrovlogs Management</h3>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb align-items-center mb-0 lh-1">
                        <li class="breadcrumb-item">
                            <a href="{{ route('dashboard') }}" class="d-flex align-items-center text-decoration-none">
                                <i class="ri-home-8-line fs-15 text-primary me-1"></i>
                                <span class="text-body fs-14 hover">Dashboard</span>
                            </a>
                        </li>
                        <li class="breadcrumb-item active" aria-current="page">
                            <span class="text-secondary">Astrovlogs</span>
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
                                <h4 class="fw-bold text-primary mb-0">{{ $totalVlogs ?? 0 }}</h4>
                                <span class="text-muted">Total Astrovlogs</span>
                            </div>
                            <i class="ri-video-line fs-2 text-primary"></i>
                        </div>
                    </div>
                </div>
                <div class="col-xl-6 col-md-6 mb-3">
                    <div class="card border-0 bg-success bg-opacity-10">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h4 class="fw-bold text-success mb-0">{{ $recentVlogs ?? 0 }}</h4>
                                <span class="text-muted">Added Last 7 Days</span>
                            </div>
                            <i class="ri-calendar-event-line fs-2 text-success"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Astrovlogs Table -->
            <div class="card bg-white rounded-10 border-0 shadow-sm">
                <div class="card-body p-0">
                    <div class="d-flex justify-content-between align-items-center p-4">
                        <h4 class="card-title mb-0">All Astrovlogs</h4>
                        <button class="btn btn-primary text-white" data-bs-toggle="modal"
                            data-bs-target="#createAstrovlogModal">
                            <i class="ri-add-line me-1"></i> Add New Astrovlog
                        </button>
                    </div>
                    <div class="table-responsive p-4 pt-0">
                        <table class="table table-hover mb-0" id="astrovlogsTable" width="100%">
                            <thead class="bg-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Thumbnail</th>
                                    <th>Title</th>
                                    <th>Duration</th>
                                    <th>Type</th>
                                    <th>Premium</th>
                                    <th>Views</th>
                                    <th>Published On</th>
                                    <th class="text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Modal -->
    @include('admin.astrovlogs.partials.create')

    <!-- Edit Modal -->
    @include('admin.astrovlogs.partials.edit')

@endsection

@push('scripts')
    <script>
        $(document).ready(function () {
            $('#astrovlogsTable').DataTable({
                processing: true,
                serverSide: true,
                ajax: "{{ route('astrovlogs.index') }}",
                columns: [
                    { data: 'id', name: 'id' },
                    { data: 'thumbnail', name: 'thumbnail', orderable: false, searchable: false },
                    { data: 'title', name: 'title' },
                    { data: 'duration', name: 'duration' },
                    { data: 'is_live', name: 'is_live' },
                    { data: 'is_premium', name: 'is_premium' },
                    { data: 'views_count', name: 'views_count' },
                    {
                        data: 'publish_date', name: 'publish_date', render: function (data) {
                            if (!data) return '—';
                            const date = new Date(data);
                            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        }
                    },
                    { data: 'actions', name: 'actions', orderable: false, searchable: false, className: 'text-end' }
                ],
                order: [[7, 'desc']], // Sort by publish_date desc by default
                drawCallback: function () {
                    feather.replace();
                }
            });

            // Initialize Select2
            $('.select2').each(function() {
                $(this).select2({
                    dropdownParent: $(this).closest('.modal'),
                    width: '100%'
                });
            });

            const editModal = document.getElementById('editAstrovlogModal');
            if (editModal) {
                editModal.addEventListener('show.bs.modal', function (event) {
                    const trigger = event.relatedTarget;
                    const vlog = JSON.parse(trigger.getAttribute('data-vlog'));

                    document.getElementById('editAstrovlogTitle').value = vlog.title || '';
                    document.getElementById('editAstrovlogVideoUrl').value = vlog.video_url || '';
                    document.getElementById('editAstrovlogDescription').value = vlog.description || '';
                    document.getElementById('editAstrovlogIsLive').value = vlog.is_live ? 1 : 0;
                    document.getElementById('editAstrovlogIsPremium').value = vlog.is_premium ? 1 : 0;
                    document.getElementById('editAstrovlogPublishDate').value = vlog.publish_date ? vlog.publish_date.split('T')[0] : '';
                    $('#editAstrologerId').val(vlog.astrologer_id).trigger('change');

                    // Handle Categories (Specializations)
                    const specializationSelect = $('#editSpecializationIds');
                    specializationSelect.val(null).trigger('change'); // Clear previous selection
                    if (vlog.specializations && vlog.specializations.length > 0) {
                        const selectedIds = vlog.specializations.map(s => s.id);
                        specializationSelect.val(selectedIds).trigger('change');
                    }

                    // Display metadata if available
                    const metadataSection = document.getElementById('metadataSection');
                    if (vlog.duration || vlog.resolution || vlog.video_format || vlog.file_size) {
                        metadataSection.style.display = 'block';
                        document.getElementById('displayDuration').textContent = vlog.duration ? Math.floor(vlog.duration / 3600) + 'h ' + Math.floor((vlog.duration % 3600) / 60) + 'm' : '—';
                        document.getElementById('displayResolution').textContent = vlog.resolution || '—';
                        document.getElementById('displayFormat').textContent = vlog.video_format || '—';
                        document.getElementById('displayFileSize').textContent = vlog.file_size ? (vlog.file_size / (1024 * 1024)).toFixed(2) + ' MB' : '—';
                    }

                    const currentImagePreview = document.getElementById('currentImagePreview');
                    const currentImageTag = document.getElementById('currentImageTag');

                    if (vlog.thumbnail) {
                        currentImageTag.src = '/storage/' + vlog.thumbnail;
                        currentImagePreview.style.display = 'block';
                    } else {
                        currentImagePreview.style.display = 'none';
                    }

                    document.getElementById('editAstrovlogForm').action = `/astrovlogs/${vlog.id}`;
                });
            }
        });
    </script>
@endpush