@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4 d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Mantra Management</h2>
                                <p class="text-muted mb-0">Upload and manage spiritual mantras</p>
                            </div>
                            <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal"
                                data-bs-target="#createMantraModal">
                                <i data-feather="upload-cloud" class="me-2" width="18"></i> Upload New Mantra
                            </button>
                        </div>
                    </div>

                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th>Thumbnail</th>
                                            <th>Title</th>
                                            <th>Author</th>
                                            <th>Categories</th>
                                            <th>Status</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($mantras as $mantra)
                                            <tr>
                                                <td>
                                                    <img src="{{ $mantra->thumbnail_url ?? asset('assets/images/default-image.png') }}"
                                                        class="rounded border shadow-sm" width="50" height="50" style="object-fit:cover;">
                                                </td>
                                                <td>
                                                    <span class="fw-semibold block">{{ $mantra->title }}</span>
                                                    <small class="text-muted block d-block mt-0.5">{{ $mantra->subtitle }}</small>
                                                </td>
                                                <td>
                                                    @php $details = ['name' => $mantra->astrologer?->name ?? 'Unknown', 'image' => $mantra->astrologer?->user?->image_url ?? null]; @endphp
                                                    <div class="d-flex align-items-center">
                                                        <img src="{{ $details['image'] ?? asset('assets/images/default-avatar.png') }}"
                                                            class="rounded-circle me-2 border shadow-sm" width="28" height="28" style="object-fit:cover;">
                                                        <span class="small">{{ $details['name'] }}</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    @foreach($mantra->categories as $cat)
                                                        <span class="badge bg-light-primary text-primary rounded-pill small px-2 py-1 mb-1">{{ $cat->name }}</span>
                                                    @endforeach
                                                </td>
                                                <td>
                                                    <span class="badge {{ $mantra->status ? 'bg-success' : 'bg-secondary' }} rounded-pill text-white px-3 py-1">
                                                        {{ $mantra->status ? 'Active' : 'Inactive' }}
                                                    </span>
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group">
                                                        <button class="btn btn-sm btn-outline-warning rounded-start-pill edit-mantra-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editMantraModal"
                                                            data-mantra="{{ json_encode($mantra->load('categories')) }}">
                                                            <i data-feather="edit" width="16"></i>
                                                        </button>
                                                        <form action="{{ route('admin.mantras.destroy', $mantra->id) }}" method="POST" class="d-inline">
                                                            @csrf @method('DELETE')
                                                            <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill" onclick="return confirm('Are you sure?')">
                                                                <i data-feather="trash-2" width="16"></i>
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr><td colspan="6" class="text-center py-5 text-muted">No mantras found.</td></tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            <div class="mt-4">{{ $mantras->links() }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Mantra Modal -->
    <div class="modal fade" id="createMantraModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('admin.mantras.store') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <div class="modal-header bg-primary text-white border-0">
                        <h5 class="modal-title">Upload New Mantra</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 row g-3">
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Title <span class="text-danger">*</span></label>
                            <input type="text" name="title" class="form-control rounded-pill" placeholder="Enter title" required>
                        </div>
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Subtitle</label>
                            <input type="text" name="subtitle" class="form-control rounded-pill" placeholder="Enter subtitle">
                        </div>
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Author / Creator <span class="text-danger">*</span></label>
                            <select name="astrologer_id" class="form-select rounded-pill" required>
                                <option value="" disabled selected>— Select Author —</option>
                                @foreach($creators as $creator)
                                    <option value="{{ $creator->id }}">{{ $creator->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Categories <span class="text-danger">*</span></label>
                            <select name="category_ids[]" class="form-control select2" multiple="multiple" style="width: 100%;" required>
                                @foreach($categories as $category)
                                    <option value="{{ $category->id }}">{{ $category->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Language</label>
                            <select name="language" class="form-select rounded-pill">
                                <option value="" selected>— Select Language —</option>
                                @foreach($languages as $lang)
                                    <option value="{{ $lang->name }}">{{ $lang->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Audio File (.mp3) <span class="text-danger">*</span></label>
                            <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small">Thumbnail / Cover Image</label>
                            <input type="file" name="thumbnail" class="form-control rounded-pill" accept="image/*">
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4 shadow-sm">Upload Mantra</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Mantra Modal -->
    <div class="modal fade" id="editMantraModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form id="editMantraForm" method="POST" enctype="multipart/form-data">
                    @csrf @method('PUT')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title">Edit Mantra</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 row g-3">
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small text-dark">Title <span class="text-danger">*</span></label>
                            <input type="text" name="title" id="editTitle" class="form-control rounded-pill" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small text-dark">Subtitle</label>
                            <input type="text" name="subtitle" id="editSubtitle" class="form-control rounded-pill">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small text-dark">Creator <span class="text-danger">*</span></label>
                            <select name="astrologer_id" id="editCreatorId" class="form-select rounded-pill" required>
                                @foreach($creators as $creator)
                                    <option value="{{ $creator->id }}">{{ $creator->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small text-dark">Language</label>
                            <select name="language" id="editLanguage" class="form-select rounded-pill">
                                <option value="">— Select Language —</option>
                                @foreach($languages as $lang)
                                    <option value="{{ $lang->name }}">{{ $lang->name }}</option>
                                @endforeach
                            </select>
                        </div>
                         <div class="col-md-12">
                            <label class="form-label fw-semibold small text-dark">Categories</label>
                            <select name="category_ids[]" id="editCategoryIds" class="form-control select2" multiple="multiple" style="width: 100%;" required>
                                @foreach($categories as $category)
                                    <option value="{{ $category->id }}">{{ $category->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-12">
                            <div class="form-text text-warning mt-0">Updating files is optional. Leave blank to keep current files.</div>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small text-dark">Audio File</label>
                            <input type="file" name="audio_file" class="form-control rounded-pill" accept="audio/*">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-semibold small text-dark">Thumbnail</label>
                            <input type="file" name="thumbnail" class="form-control rounded-pill" accept="image/*">
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-warning rounded-pill px-4 text-white shadow-sm">Update Mantra</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    @push('scripts')
        <script>
            $(document).ready(function() {
                // Initialize Select2 on page load for the create modal
                $('.select2').select2({
                    placeholder: "Select categories",
                    allowClear: true,
                    width: '100%'
                });

                // Re-initialize or handle modal focus issues
                $('#createMantraModal').on('shown.bs.modal', function () {
                    $(this).find('.select2').select2({
                        dropdownParent: $('#createMantraModal')
                    });
                });

                const editModal = document.getElementById('editMantraModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const mantra = JSON.parse(event.relatedTarget.getAttribute('data-mantra'));
                    document.getElementById('editTitle').value = mantra.title;
                    document.getElementById('editSubtitle').value = mantra.subtitle || '';
                    document.getElementById('editCreatorId').value = mantra.astrologer_id || '';
                    document.getElementById('editLanguage').value = mantra.language || '';
                    document.getElementById('editMantraForm').action = `/admin/mantras/${mantra.id}`;
                    
                    // Set categories and trigger change for Select2
                    const cats = mantra.categories.map(c => c.id.toString());
                    $('#editCategoryIds').val(cats).trigger('change');
                    
                    // Initialize Select2 for edit modal if not already
                    $('#editCategoryIds').select2({
                        dropdownParent: $('#editMantraModal'),
                        width: '100%'
                    });
                });
            });
        </script>
    @endpush
@endsection
