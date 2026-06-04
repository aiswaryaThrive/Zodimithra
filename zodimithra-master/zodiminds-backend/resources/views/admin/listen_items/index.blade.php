@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <!-- Header Section -->
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4 d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Listen Items</h2>
                                <p class="text-muted mb-0">Manage audio tracks, mantras, and healing sounds</p>
                            </div>
                            <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal"
                                data-bs-target="#createItemModal">
                                <i data-feather="plus" class="me-2" width="18"></i> Add New Item
                            </button>
                        </div>
                    </div>

                    @if(session('success'))
                        <div class="alert alert-success alert-dismissible fade show border-0 shadow-sm rounded-pill px-4 mb-4"
                            role="alert">
                            <i data-feather="check-circle" class="me-2" width="18"></i>
                            {{ session('success') }}
                            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                        </div>
                    @endif

                    @if($errors->any())
                        <div class="alert alert-danger alert-dismissible fade show border-0 shadow-sm rounded-3 px-4 mb-4"
                            role="alert">
                            <div class="d-flex align-items-center mb-2">
                                <i data-feather="alert-circle" class="me-2" width="18"></i>
                                <h6 class="mb-0 fw-bold">Please fix the following errors:</h6>
                            </div>
                            <ul class="mb-0 ps-4">
                                @foreach($errors->all() as $error)
                                    <li>{{ $error }}</li>
                                @endforeach
                            </ul>
                            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                        </div>
                    @endif

                    <!-- Items Table -->
                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th class="ps-4">Thumbnail</th>
                                            <th>Title & Artist</th>
                                            <th>Category</th>
                                            <th>Type/Lang</th>
                                            <th>Stats</th>
                                            <th>Status</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($items as $item)
                                            <tr class="item-row">
                                                <td class="ps-4">
                                                    @if($item->thumbnail)
                                                        <img src="{{ asset('storage/' . $item->thumbnail) }}"
                                                            class="rounded shadow-sm" width="45" height="45"
                                                            style="object-fit:cover;">
                                                    @else
                                                        <div class="rounded bg-light d-flex align-items-center justify-content-center"
                                                            style="width:45px; height:45px;">
                                                            <i data-feather="music" class="text-muted" width="20"></i>
                                                        </div>
                                                    @endif
                                                </td>
                                                <td>
                                                    <div class="d-flex flex-column">
                                                        <span class="fw-bold text-dark">{{ $item->title }}</span>
                                                        <span
                                                            class="text-muted small">{{ $item->author ?: 'Unknown Artist' }}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <span
                                                        class="badge bg-light-primary text-primary border-0 rounded-pill px-3">
                                                        {{ $item->category->name }}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div class="d-flex flex-column">
                                                        <span
                                                            class="text-dark small fw-medium">{{ ucfirst($item->type) }}</span>
                                                        <span class="text-muted mini">{{ $item->language }}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div class="d-flex align-items-center text-muted small">
                                                        <i data-feather="play" width="12" class="me-1"></i>
                                                        {{ number_format($item->play_count) }}
                                                        <span class="mx-2">|</span>
                                                        <i data-feather="clock" width="12" class="me-1"></i>
                                                        {{ floor($item->duration / 60) }}:{{ sprintf('%02d', $item->duration % 60) }}
                                                    </div>
                                                </td>
                                                <td>
                                                    @if($item->status)
                                                        <span class="badge bg-success rounded-pill px-3">Active</span>
                                                    @else
                                                        <span class="badge bg-secondary rounded-pill px-3">Inactive</span>
                                                    @endif
                                                    @if($item->is_popular)
                                                        <span class="badge bg-warning text-dark rounded-pill ms-1"><i
                                                                data-feather="star" width="10"></i> Popular</span>
                                                    @endif
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group" role="group">
                                                        <button
                                                            class="btn btn-sm btn-outline-warning rounded-start-pill edit-item-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editItemModal"
                                                            data-item="{{ json_encode($item) }}">
                                                            <i data-feather="edit" width="16"></i>
                                                        </button>

                                                        <form action="{{ route('listen-items.destroy', $item->id) }}"
                                                            method="POST">
                                                            @csrf
                                                            @method('DELETE')
                                                            <button type="submit"
                                                                class="btn btn-sm btn-outline-danger rounded-end-pill"
                                                                onclick="return confirm('Are you sure you want to delete this item?')">
                                                                <i data-feather="trash-2" width="16"></i>
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="7" class="text-center py-5">
                                                    <div class="mb-4">
                                                        <i data-feather="mic" class="text-muted" width="64"></i>
                                                    </div>
                                                    <h5 class="text-muted">No listen items found</h5>
                                                    <p class="text-muted">Start adding audio content to your categories.</p>
                                                </td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            @if($items->hasPages())
                                <div class="d-flex justify-content-between align-items-center mt-4">
                                    <p class="mb-0 text-muted small">Showing {{ $items->firstItem() }} to
                                        {{ $items->lastItem() }} of {{ $items->total() }} entries
                                    </p>
                                    {{ $items->links() }}
                                </div>
                            @endif
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Item Modal -->
    <div class="modal fade" id="createItemModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('listen-items.store') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <div class="modal-header bg-gradient-primary text-white border-0">
                        <h5 class="modal-title"><i data-feather="plus-circle" class="me-2"></i> Create Listen Item</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Title <span class="text-danger">*</span></label>
                                <input type="text" name="title" class="form-control rounded-pill"
                                    placeholder="e.g. Surya Namaskar Prayer" value="{{ old('title') }}" required>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Category <span class="text-danger">*</span></label>
                                <select name="category_id" class="form-select rounded-pill" required>
                                    <option value="">Select Category</option>
                                    @foreach($categories as $category)
                                        <option value="{{ $category->id }}" {{ old('category_id') == $category->id ? 'selected' : '' }}>{{ $category->name }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Subtitle</label>
                                <input type="text" name="subtitle" class="form-control rounded-pill"
                                    placeholder="e.g. Healing Mantra" value="{{ old('subtitle') }}">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Author/Artist</label>
                                <input type="text" name="author" class="form-control rounded-pill"
                                    placeholder="e.g. Pandit Vaidyanathan" value="{{ old('author') }}">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Type</label>
                                <input type="text" name="type" class="form-control rounded-pill"
                                    placeholder="e.g. mantra, healing" value="{{ old('type') }}">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Language</label>
                                <input type="text" name="language" class="form-control rounded-pill"
                                    placeholder="e.g. Sanskrit" value="{{ old('language') }}">
                            </div>
                            <!-- <div class="col-md-4">
                                            <label class="form-label fw-semibold">Duration (sec)</label>
                                            <input type="number" name="duration" class="form-control rounded-pill" value="{{ old('duration', 0) }}" min="0">
                                        </div> -->
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Thumbnail</label>
                                <input type="file" name="thumbnail" class="form-control rounded-pill" accept="image/*">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Audio File (MP3)</label>
                                <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                            </div>
                            <div class="col-md-4">
                                <div class="form-check form-switch mt-2">
                                    <label class="form-check-label fw-semibold">Popular</label>
                                    <input type="hidden" name="is_popular" value="0">
                                    <input class="form-check-input" type="checkbox" name="is_popular" value="1" {{ old('is_popular') ? 'checked' : '' }}>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label fw-semibold">Status</label>
                                <select name="status" class="form-select rounded-pill">
                                    <option value="1" {{ old('status', '1') == '1' ? 'selected' : '' }}>Active</option>
                                    <option value="0" {{ old('status') == '0' ? 'selected' : '' }}>Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4"
                            data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4 shadow-sm"><i data-feather="check"
                                class="me-2"></i> Save Item</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Item Modal -->
    <div class="modal fade" id="editItemModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form id="editItemForm" method="POST" enctype="multipart/form-data">
                    @csrf @method('PUT')
                    <div class="modal-header bg-gradient-warning text-white border-0">
                        <h5 class="modal-title"><i data-feather="edit" class="me-2"></i> Edit Listen Item</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Title <span class="text-danger">*</span></label>
                                <input type="text" name="title" id="editTitle" class="form-control rounded-pill" required>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Category <span class="text-danger">*</span></label>
                                <select name="category_id" id="editCategory" class="form-select rounded-pill" required>
                                    @foreach($categories as $category)
                                        <option value="{{ $category->id }}">{{ $category->name }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Subtitle</label>
                                <input type="text" name="subtitle" id="editSubtitle" class="form-control rounded-pill">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Author/Artist</label>
                                <input type="text" name="author" id="editAuthor" class="form-control rounded-pill">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Type</label>
                                <input type="text" name="type" id="editType" class="form-control rounded-pill">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Language</label>
                                <input type="text" name="language" id="editLanguage" class="form-control rounded-pill">
                            </div>
                            <!-- <div class="col-md-4">
                                    <label class="form-label fw-semibold">Duration (sec)</label>
                                    <input type="number" name="duration" id="editDuration" class="form-control rounded-pill"
                                        min="0">
                                </div> -->
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Thumbnail</label>
                                <div id="currentThumb" class="mb-2"></div>
                                <input type="file" name="thumbnail" class="form-control rounded-pill" accept="image/*">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Audio File (MP3)</label>
                                <div id="currentAudio" class="mb-2"></div>
                                <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                            </div>
                            <div class="col-md-4">
                                <div class="form-check form-switch mt-2">
                                    <label class="form-check-label fw-semibold">Popular</label>
                                    <input type="hidden" name="is_popular" value="0">
                                    <input class="form-check-input" type="checkbox" name="is_popular" id="editPopular"
                                        value="1">
                                </div>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label fw-semibold">Status</label>
                                <select name="status" id="editStatus" class="form-select rounded-pill">
                                    <option value="1">Active</option>
                                    <option value="0">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4"
                            data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-warning rounded-pill px-4 shadow-sm"><i data-feather="save"
                                class="me-2"></i> Update Item</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <style>
        .card {
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .card:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .item-row:hover {
            background-color: #f8f9fa;
            transform: translateX(4px);
            transition: all 0.2s;
        }

        .bg-light-primary {
            background-color: rgba(78, 115, 223, 0.1);
        }

        .bg-gradient-primary {
            background: linear-gradient(135deg, #4e73df 0%, #224abe 100%);
        }

        .bg-gradient-warning {
            background: linear-gradient(135deg, #f6c23e 0%, #dda20a 100%);
        }

        .table th {
            border-top: none;
            font-weight: 600;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #6c757d;
        }

        .table td {
            vertical-align: middle;
            padding: 1rem 0.75rem;
        }

        .modal-content {
            border-radius: 1rem;
            overflow: hidden;
        }

        .form-control,
        .form-select {
            border: 1px solid #e3e6f0;
            padding: 0.5rem 1rem;
        }

        .form-control:focus,
        .form-select:focus {
            border-color: #4e73df;
            box-shadow: 0 0 0 0.2rem rgba(78, 115, 223, 0.25);
        }

        .mini {
            font-size: 0.75rem;
        }
    </style>

    @push('scripts')
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                if (typeof feather !== 'undefined') { feather.replace(); }

                const editModal = document.getElementById('editItemModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const item = JSON.parse(event.relatedTarget.getAttribute('data-item'));
                    const form = document.getElementById('editItemForm');

                    form.action = `/listen-items/${item.id}`;
                    document.getElementById('editTitle').value = item.title;
                    document.getElementById('editCategory').value = item.category_id;
                    document.getElementById('editSubtitle').value = item.subtitle || '';
                    document.getElementById('editAuthor').value = item.author || '';
                    document.getElementById('editType').value = item.type || '';
                    document.getElementById('editLanguage').value = item.language || '';
                    document.getElementById('editDuration').value = item.duration;
                    document.getElementById('editPopular').checked = item.is_popular;
                    document.getElementById('editStatus').value = item.status ? "1" : "0";

                    const currentThumb = document.getElementById('currentThumb');
                    currentThumb.innerHTML = item.thumbnail
                        ? `<img src="/storage/${item.thumbnail}" width="100" class="rounded border mb-2">`
                        : '<small class="text-muted d-block mb-2">No thumbnail</small>';

                    const currentAudio = document.getElementById('currentAudio');
                    currentAudio.innerHTML = item.audio_file
                        ? `<div class="alert alert-light border py-2 px-3 small d-flex align-items-center mb-2">
                                                         <i data-feather="file" class="me-2" width="14"></i> ${item.audio_file.split('/').pop()}
                                                       </div>`
                        : '<small class="text-muted d-block mb-2">No audio file uploaded</small>';

                    feather.replace();
                });
            });
        </script>
    @endpush
@endsection