@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="container-fluid">

        {{-- Header --}}
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4 mt-1">
            <h3 class="mb-0">Dhyana Management</h3>
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb align-items-center mb-0 lh-1">
                    <li class="breadcrumb-item">
                        <a href="{{ route('dashboard') }}" class="d-flex align-items-center text-decoration-none">
                            <i class="ri-home-8-line fs-15 text-primary me-1"></i>
                            <span class="text-body fs-14">Dashboard</span>
                        </a>
                    </li>
                    <li class="breadcrumb-item active" aria-current="page">
                        <span class="text-secondary">Dhyana</span>
                    </li>
                </ol>
            </nav>
        </div>

        {{-- Flash messages --}}
        @if(session('success'))
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                {{ session('success') }}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        @endif
        @if($errors->any())
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <ul class="mb-0">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        @endif

        {{-- Stats --}}
        <div class="row mb-4">
            <div class="col-md-4 mb-3">
                <div class="card border-0 bg-primary bg-opacity-10">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <h4 class="fw-bold text-primary mb-0">{{ $bgMusic->count() }}</h4>
                            <span class="text-muted">BG Music Tracks</span>
                        </div>
                        <i class="ri-music-2-line fs-2 text-primary"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-4 mb-3">
                <div class="card border-0 bg-success bg-opacity-10">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <h4 class="fw-bold text-success mb-0">{{ $bgMusic->where('is_active', true)->count() }}</h4>
                            <span class="text-muted">Active BG Tracks</span>
                        </div>
                        <i class="ri-checkbox-circle-line fs-2 text-success"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-4 mb-3">
                <div class="card border-0 bg-info bg-opacity-10">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <h4 class="fw-bold text-info mb-0">{{ $vocalGuides->count() }}</h4>
                            <span class="text-muted">Vocal Guides</span>
                        </div>
                        <i class="ri-mic-line fs-2 text-info"></i>
                    </div>
                </div>
            </div>
        </div>

        {{-- Tabs --}}
        <ul class="nav nav-tabs mb-0" id="dhyanaTab" role="tablist">
            <li class="nav-item" role="presentation">
                <button class="nav-link active" id="bg-music-tab" data-bs-toggle="tab" data-bs-target="#bg-music-pane" type="button" role="tab">
                    <i class="ri-music-2-line me-1"></i> Background Music
                </button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="vocal-tab" data-bs-toggle="tab" data-bs-target="#vocal-pane" type="button" role="tab">
                    <i class="ri-mic-line me-1"></i> Vocal Guides
                </button>
            </li>
        </ul>

        <div class="tab-content" id="dhyanaTabContent">

            {{-- TAB 1: Background Music --}}
            <div class="tab-pane fade show active" id="bg-music-pane" role="tabpanel">
                <div class="card bg-white border-0 shadow-sm rounded-0 rounded-bottom rounded-end">
                    <div class="card-body p-0">
                        <div class="d-flex justify-content-between align-items-center p-4">
                            <h5 class="card-title mb-0">All Background Music</h5>
                            <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createBgMusicModal">
                                <i data-feather="plus" width="16" class="me-1"></i> Add Track
                            </button>
                        </div>
                        <div class="table-responsive px-4 pb-4">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th>#</th>
                                        <th>Icon</th>
                                        <th>Name</th>
                                        <th>Audio</th>
                                        <th>Category</th>
                                        <th>Order</th>
                                        <th>Status</th>
                                        <th class="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @forelse($bgMusic as $music)
                                        <tr>
                                            <td class="text-muted small">{{ $music->id }}</td>
                                            <td>
                                                @if($music->icon)
                                                    <img src="{{ asset('storage/' . $music->icon) }}"
                                                         alt="{{ $music->name }}"
                                                         class="rounded border"
                                                         width="44" height="44" style="object-fit:cover;">
                                                @else
                                                    <div class="rounded border bg-light d-flex align-items-center justify-content-center"
                                                         style="width:44px;height:44px;">
                                                        <i data-feather="music" width="20" class="text-muted"></i>
                                                    </div>
                                                @endif
                                            </td>
                                            <td>
                                                <span class="fw-semibold">{{ $music->name }}</span>
                                                <small class="d-block text-muted">{{ $music->slug }}</small>
                                            </td>
                                            <td>
                                                @if($music->audio_file)
                                                    <audio controls style="height:30px;max-width:160px;">
                                                        <source src="{{ asset('storage/' . $music->audio_file) }}">
                                                    </audio>
                                                @else
                                                    <span class="text-muted small">No file</span>
                                                @endif
                                            </td>
                                            <td>
                                                @if($music->category === 'guided')
                                                    <span class="badge bg-purple rounded-pill px-3" style="background-color:#6f42c1;">Guided</span>
                                                @else
                                                    <span class="badge bg-info rounded-pill px-3">Unguided</span>
                                                @endif
                                            </td>
                                            <td>{{ $music->sort_order }}</td>
                                            <td>
                                                @if($music->is_active)
                                                    <span class="badge bg-success rounded-pill px-3">Active</span>
                                                @else
                                                    <span class="badge bg-secondary rounded-pill px-3">Inactive</span>
                                                @endif
                                            </td>
                                            <td class="text-end">
                                                <button class="btn btn-sm btn-outline-warning me-1"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#editBgMusicModal"
                                                    data-music="{{ json_encode($music) }}">
                                                    <i data-feather="edit-2" width="14"></i>
                                                </button>
                                                <form action="{{ route('admin.dhyana.bg-music.destroy', $music->id) }}"
                                                      method="POST" class="d-inline"
                                                      onsubmit="return confirm('Delete {{ $music->name }}?')">
                                                    @csrf @method('DELETE')
                                                    <button type="submit" class="btn btn-sm btn-outline-danger">
                                                        <i data-feather="trash-2" width="14"></i>
                                                    </button>
                                                </form>
                                            </td>
                                        </tr>
                                    @empty
                                        <tr>
                                            <td colspan="8" class="text-center py-5 text-muted">No background music yet.</td>
                                        </tr>
                                    @endforelse
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {{-- TAB 2: Vocal Guides --}}
            <div class="tab-pane fade" id="vocal-pane" role="tabpanel">
                <div class="card bg-white border-0 shadow-sm rounded-0 rounded-bottom rounded-end">
                    <div class="card-body p-0">
                        <div class="d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 class="card-title mb-0">Vocal Guides</h5>
                                <small class="text-muted">Only one guide can be active at a time.</small>
                            </div>
                            <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createVocalModal">
                                <i data-feather="upload-cloud" width="16" class="me-1"></i> Upload Guide
                            </button>
                        </div>
                        <div class="table-responsive px-4 pb-4">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Audio</th>
                                        <th>Status</th>
                                        <th>Uploaded</th>
                                        <th class="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @forelse($vocalGuides as $guide)
                                        <tr class="{{ $guide->is_active ? 'table-success' : '' }}">
                                            <td class="text-muted small">{{ $guide->id }}</td>
                                            <td>
                                                <span class="fw-semibold">{{ $guide->name }}</span>
                                                @if($guide->is_active)
                                                    <span class="badge bg-success ms-2 rounded-pill">Active</span>
                                                @endif
                                            </td>
                                            <td>
                                                @if($guide->audio_file)
                                                    <audio controls style="height:30px;max-width:180px;">
                                                        <source src="{{ asset('storage/' . $guide->audio_file) }}">
                                                    </audio>
                                                @else
                                                    <span class="text-muted small">No file</span>
                                                @endif
                                            </td>
                                            <td>
                                                @if($guide->is_active)
                                                    <span class="badge bg-success rounded-pill px-3">Active</span>
                                                @else
                                                    <span class="badge bg-secondary rounded-pill px-3">Inactive</span>
                                                @endif
                                            </td>
                                            <td class="text-muted small">{{ $guide->created_at->format('d M Y') }}</td>
                                            <td class="text-end">
                                                @if(!$guide->is_active)
                                                    <form action="{{ route('admin.dhyana.vocal-guides.set-active', $guide->id) }}"
                                                          method="POST" class="d-inline">
                                                        @csrf
                                                        <button type="submit" class="btn btn-sm btn-outline-success me-1" title="Set as Active">
                                                            <i data-feather="check-circle" width="14"></i>
                                                        </button>
                                                    </form>
                                                @endif
                                                <button class="btn btn-sm btn-outline-warning me-1"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#editVocalModal"
                                                    data-guide="{{ json_encode($guide) }}">
                                                    <i data-feather="edit-2" width="14"></i>
                                                </button>
                                                <form action="{{ route('admin.dhyana.vocal-guides.destroy', $guide->id) }}"
                                                      method="POST" class="d-inline"
                                                      onsubmit="return confirm('Delete {{ $guide->name }}?')">
                                                    @csrf @method('DELETE')
                                                    <button type="submit" class="btn btn-sm btn-outline-danger">
                                                        <i data-feather="trash-2" width="14"></i>
                                                    </button>
                                                </form>
                                            </td>
                                        </tr>
                                    @empty
                                        <tr>
                                            <td colspan="6" class="text-center py-5 text-muted">No vocal guides yet.</td>
                                        </tr>
                                    @endforelse
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

        </div>{{-- end tab-content --}}
    </div>
</div>

{{-- ═══════════════════════════════════════════════════════════════════ --}}
{{-- MODALS --}}
{{-- ═══════════════════════════════════════════════════════════════════ --}}

{{-- Create BG Music --}}
<div class="modal fade" id="createBgMusicModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form id="createBgMusicForm" action="{{ route('admin.dhyana.bg-music.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-header bg-primary text-white border-0">
                    <h5 class="modal-title"><i data-feather="plus-circle" width="18" class="me-2"></i> Add Background Music</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Track Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g. Rain Drops" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Sort Order</label>
                            <input type="number" name="sort_order" class="form-control rounded-pill" placeholder="0" min="0">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Category <span class="text-danger">*</span></label>
                            <select name="category" class="form-select rounded-pill" required>
                                <option value="unguided">Unguided</option>
                                <option value="guided">Guided</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Icon Image</label>
                            <input type="file" name="icon" class="form-control rounded-pill" accept="image/*">
                            <small class="text-muted">PNG, JPG, SVG (max 2MB)</small>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Audio File</label>
                            <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                            <small class="text-muted">MP3, WAV, OGG (max 100MB)</small>
                        </div>
                        <div class="col-12 upload-progress-wrap" style="display:none;">
                            <div class="d-flex justify-content-between mb-1">
                                <small class="fw-semibold text-primary upload-label">Uploading...</small>
                                <small class="upload-percent text-muted">0%</small>
                            </div>
                            <div class="progress" style="height:10px;border-radius:10px;">
                                <div class="progress-bar progress-bar-striped progress-bar-animated bg-primary upload-bar"
                                     role="progressbar" style="width:0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" id="createBgMusicBtn" class="btn btn-primary rounded-pill px-4">
                        <i data-feather="save" width="15" class="me-1"></i> Save Track
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- Edit BG Music --}}
<div class="modal fade" id="editBgMusicModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content border-0 shadow-lg">
            <form id="editBgMusicForm" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="modal-header bg-warning text-white border-0">
                    <h5 class="modal-title"><i data-feather="edit-2" width="18" class="me-2"></i> Edit Background Music</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Track Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editBgName" class="form-control rounded-pill" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Sort Order</label>
                            <input type="number" name="sort_order" id="editBgOrder" class="form-control rounded-pill" min="0">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Status</label>
                            <select name="is_active" id="editBgActive" class="form-select rounded-pill">
                                <option value="1">Active</option>
                                <option value="0">Inactive</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Category</label>
                            <select name="category" id="editBgCategory" class="form-select rounded-pill">
                                <option value="unguided">Unguided</option>
                                <option value="guided">Guided</option>
                            </select>
                        </div>
                        <div class="col-12">
                            <div class="alert alert-info py-2 small mb-0">
                                Leave file fields blank to keep the current icon / audio.
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Replace Icon</label>
                            <input type="file" name="icon" class="form-control rounded-pill" accept="image/*">
                            <div id="editBgCurrentIcon" class="mt-2"></div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Replace Audio</label>
                            <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                            <div id="editBgCurrentAudio" class="mt-2"></div>
                        </div>
                        <div class="col-12 upload-progress-wrap" style="display:none;">
                            <div class="d-flex justify-content-between mb-1">
                                <small class="fw-semibold text-warning upload-label">Uploading...</small>
                                <small class="upload-percent text-muted">0%</small>
                            </div>
                            <div class="progress" style="height:10px;border-radius:10px;">
                                <div class="progress-bar progress-bar-striped progress-bar-animated bg-warning upload-bar"
                                     role="progressbar" style="width:0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" id="editBgMusicBtn" class="btn btn-warning rounded-pill px-4 text-white">
                        <i data-feather="save" width="15" class="me-1"></i> Update
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- Create Vocal Guide --}}
<div class="modal fade" id="createVocalModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content border-0 shadow-lg">
            <form id="createVocalForm" action="{{ route('admin.dhyana.vocal-guides.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-header bg-primary text-white border-0">
                    <h5 class="modal-title"><i data-feather="upload-cloud" width="18" class="me-2"></i> Upload Vocal Guide</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-12">
                            <label class="form-label fw-semibold small">Guide Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g. Guided Meditation v1" required>
                        </div>
                        <div class="col-12">
                            <label class="form-label fw-semibold small">Audio File</label>
                            <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                            <small class="text-muted">MP3, WAV, OGG (max 200MB)</small>
                        </div>
                        <div class="col-12 upload-progress-wrap" style="display:none;">
                            <div class="d-flex justify-content-between mb-1">
                                <small class="fw-semibold text-primary upload-label">Uploading...</small>
                                <small class="upload-percent text-muted">0%</small>
                            </div>
                            <div class="progress" style="height:10px;border-radius:10px;">
                                <div class="progress-bar progress-bar-striped progress-bar-animated bg-primary upload-bar"
                                     role="progressbar" style="width:0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" id="createVocalBtn" class="btn btn-primary rounded-pill px-4">
                        <i data-feather="upload-cloud" width="15" class="me-1"></i> Upload
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- Edit Vocal Guide --}}
<div class="modal fade" id="editVocalModal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content border-0 shadow-lg">
            <form id="editVocalForm" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="modal-header bg-warning text-white border-0">
                    <h5 class="modal-title"><i data-feather="edit-2" width="18" class="me-2"></i> Edit Vocal Guide</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-3">
                        <div class="col-12">
                            <label class="form-label fw-semibold small">Guide Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editVocalName" class="form-control rounded-pill" required>
                        </div>
                        <div class="col-12">
                            <label class="form-label fw-semibold small">Replace Audio</label>
                            <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                            <div id="editVocalCurrentAudio" class="mt-2"></div>
                            <small class="text-muted">Leave blank to keep current file.</small>
                        </div>
                        <div class="col-12 upload-progress-wrap" style="display:none;">
                            <div class="d-flex justify-content-between mb-1">
                                <small class="fw-semibold text-warning upload-label">Uploading...</small>
                                <small class="upload-percent text-muted">0%</small>
                            </div>
                            <div class="progress" style="height:10px;border-radius:10px;">
                                <div class="progress-bar progress-bar-striped progress-bar-animated bg-warning upload-bar"
                                     role="progressbar" style="width:0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" id="editVocalBtn" class="btn btn-warning rounded-pill px-4 text-white">
                        <i data-feather="save" width="15" class="me-1"></i> Update
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

@push('scripts')
<script>
$(document).ready(function () {
    feather.replace();

    // ── Modal data population ──────────────────────────────────────────────

    document.getElementById('editBgMusicModal').addEventListener('show.bs.modal', function (e) {
        const m = JSON.parse(e.relatedTarget.getAttribute('data-music'));
        document.getElementById('editBgName').value     = m.name;
        document.getElementById('editBgOrder').value    = m.sort_order;
        document.getElementById('editBgActive').value   = m.is_active ? '1' : '0';
        document.getElementById('editBgCategory').value = m.category || 'unguided';
        document.getElementById('editBgMusicForm').action = '/admin/dhyana/bg-music/' + m.id;

        document.getElementById('editBgCurrentIcon').innerHTML  = m.icon
            ? '<img src="/storage/' + m.icon + '" width="44" height="44" class="rounded border" style="object-fit:cover;">'
            : '';
        document.getElementById('editBgCurrentAudio').innerHTML = m.audio_file
            ? '<audio controls style="height:28px;max-width:200px;"><source src="/storage/' + m.audio_file + '"></audio>'
            : '';

        resetProgress(document.getElementById('editBgMusicForm'));
    });

    document.getElementById('editVocalModal').addEventListener('show.bs.modal', function (e) {
        const g = JSON.parse(e.relatedTarget.getAttribute('data-guide'));
        document.getElementById('editVocalName').value = g.name;
        document.getElementById('editVocalForm').action = '/admin/dhyana/vocal-guides/' + g.id;

        document.getElementById('editVocalCurrentAudio').innerHTML = g.audio_file
            ? '<audio controls style="height:28px;max-width:200px;"><source src="/storage/' + g.audio_file + '"></audio>'
            : '';

        resetProgress(document.getElementById('editVocalForm'));
    });

    // Reset progress bar when modal is hidden
    ['createBgMusicModal','editBgMusicModal','createVocalModal','editVocalModal'].forEach(function(id) {
        document.getElementById(id).addEventListener('hidden.bs.modal', function () {
            resetProgress(this.querySelector('form'));
        });
    });

    // ── XHR upload with progress for all 4 forms ──────────────────────────

    attachUploadProgress('createBgMusicForm', 'createBgMusicBtn');
    attachUploadProgress('editBgMusicForm',   'editBgMusicBtn');
    attachUploadProgress('createVocalForm',   'createVocalBtn');
    attachUploadProgress('editVocalForm',     'editVocalBtn');

    // ── Restore active tab after page reload ──────────────────────────────
    const savedTab = sessionStorage.getItem('dhyanaActiveTab');
    if (savedTab === 'vocal') {
        new bootstrap.Tab(document.getElementById('vocal-tab')).show();
        sessionStorage.removeItem('dhyanaActiveTab');
    }
});

function attachUploadProgress(formId, btnId) {
    const form = document.getElementById(formId);
    const btn  = document.getElementById(btnId);
    if (!form || !btn) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (!form.checkValidity()) { form.reportValidity(); return; }

        const wrap    = form.querySelector('.upload-progress-wrap');
        const bar     = form.querySelector('.upload-bar');
        const percent = form.querySelector('.upload-percent');
        const label   = form.querySelector('.upload-label');
        const hasFile = Array.from(form.querySelectorAll('input[type=file]')).some(f => f.files.length > 0);

        // Clear previous inline errors
        form.querySelectorAll('.text-danger.xhr-error').forEach(el => el.remove());

        wrap.style.display  = 'block';
        btn.disabled        = true;
        label.textContent   = hasFile ? 'Uploading...' : 'Saving...';
        btn.innerHTML       = '<span class="spinner-border spinner-border-sm me-1"></span> ' + (hasFile ? 'Uploading...' : 'Saving...');

        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', function (e) {
            if (!e.lengthComputable) return;
            const pct = Math.round((e.loaded / e.total) * 100);
            bar.style.width = pct + '%';
            bar.setAttribute('aria-valuenow', pct);
            percent.textContent = pct + '%';
            if (pct === 100) {
                label.textContent = 'Processing...';
                bar.classList.remove('progress-bar-animated');
            }
        });

        xhr.addEventListener('load', function () {
            let res = null;
            try { res = JSON.parse(xhr.responseText); } catch (err) {}

            if (xhr.status === 422 && res && res.errors) {
                // Validation errors — show them inline
                resetProgress(form);
                btn.disabled  = false;
                btn.innerHTML = 'Retry';
                Object.values(res.errors).forEach(function (messages) {
                    const el = document.createElement('div');
                    el.className = 'text-danger small mt-2 xhr-error';
                    el.textContent = messages[0];
                    wrap.before(el);
                });
                return;
            }

            // Success
            bar.style.width = '100%';
            percent.textContent = '100%';
            label.textContent   = 'Saved!';
            bar.classList.remove('bg-primary', 'bg-warning', 'progress-bar-striped', 'progress-bar-animated');
            bar.classList.add('bg-success');
            btn.innerHTML = '<i class="ri-check-line me-1"></i> Done';

            if (res && res.tab) sessionStorage.setItem('dhyanaActiveTab', res.tab);

            setTimeout(function () { window.location.reload(); }, 600);
        });

        xhr.addEventListener('error', function () {
            label.textContent = 'Upload failed!';
            bar.classList.remove('bg-primary', 'bg-warning', 'progress-bar-animated');
            bar.classList.add('bg-danger');
            percent.textContent = '';
            btn.disabled  = false;
            btn.innerHTML = 'Retry';
        });

        xhr.open('POST', form.action);
        xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
        xhr.send(new FormData(form));
    });
}

function resetProgress(form) {
    if (!form) return;
    const wrap    = form.querySelector('.upload-progress-wrap');
    const bar     = form.querySelector('.upload-bar');
    const percent = form.querySelector('.upload-percent');
    const label   = form.querySelector('.upload-label');
    if (!wrap) return;

    wrap.style.display = 'none';
    bar.style.width    = '0%';
    bar.setAttribute('aria-valuenow', 0);
    bar.className = 'progress-bar progress-bar-striped progress-bar-animated upload-bar '
                  + (form.querySelector('.modal-header')?.classList.contains('bg-warning') ? 'bg-warning' : 'bg-primary');
    percent.textContent = '0%';
    if (label) label.textContent = 'Uploading...';
}
</script>
@endpush
@endsection
