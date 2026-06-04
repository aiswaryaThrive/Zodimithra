@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4 d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Tarot Cards Management</h2>
                                <p class="text-muted mb-0">Manage the 22 Major Arcana and their interpretations</p>
                            </div>
                            <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal"
                                data-bs-target="#createCardModal">
                                <i data-feather="plus-circle" class="me-2" width="18"></i> Add New Card
                            </button>
                        </div>
                    </div>

                    @if(session('success'))
                        <div class="alert alert-success border-0 rounded-pill shadow-sm mb-4 px-4 py-3">{{ session('success') }}</div>
                    @endif
                    @if($errors->any())
                        <div class="alert alert-danger border-0 rounded shadow-sm mb-4 p-3">
                            <ul class="mb-0">
                                @foreach($errors->all() as $error)
                                    <li>{{ $error }}</li>
                                @endforeach
                            </ul>
                        </div>
                    @endif

                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th>Image</th>
                                            <th>Name</th>
                                            <th>Type</th>
                                            <th>Meanings Outline</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($cards as $card)
                                            <tr>
                                                <td>
                                                    <img src="{{ $card->image_path ?? asset('assets/tools/tarot.png') }}"
                                                        class="rounded border shadow-sm" width="50" height="70" style="object-fit:cover;">
                                                </td>
                                                <td>
                                                    <span class="fw-semibold block">{{ $card->name }}</span>
                                                </td>
                                                <td>
                                                    <span class="badge bg-light-info text-info rounded-pill small px-2 py-1 mb-1">{{ ucfirst($card->type) }}</span>
                                                </td>
                                                <td>
                                                    <small class="text-muted d-block text-truncate" style="max-width:350px;"><b>Overall:</b> {{ $card->meaning_overall }}</small>
                                                    <small class="text-muted d-block text-truncate" style="max-width:350px;"><b>Love:</b> {{ $card->meaning_love }}</small>
                                                    <small class="text-muted d-block text-truncate" style="max-width:350px;"><b>Career:</b> {{ $card->meaning_career }}</small>
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group">
                                                        <button class="btn btn-sm btn-outline-warning rounded-start-pill edit-card-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editCardModal"
                                                            data-card="{{ json_encode($card->toArray()) }}">
                                                            <i data-feather="edit" width="16"></i> Edit
                                                        </button>
                                                        <form action="{{ route('admin.tarot-cards.destroy', $card->id) }}" method="POST" class="d-inline">
                                                            @csrf @method('DELETE')
                                                            <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill" onclick="return confirm('Are you sure?')">
                                                                <i data-feather="trash-2" width="16"></i> Delete
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr><td colspan="5" class="text-center py-5 text-muted">No tarot cards found.</td></tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            <div class="mt-4">{{ $cards->links('pagination::bootstrap-5') }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Card Modal -->
    <div class="modal fade" id="createCardModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('admin.tarot-cards.store') }}" method="POST">
                    @csrf
                    <div class="modal-header bg-primary text-white border-0">
                        <h5 class="modal-title">Add New Tarot Card</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 row g-3">
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Card Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g. The Moon" required>
                        </div>
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small">Type <span class="text-danger">*</span></label>
                            <select name="type" class="form-select rounded-pill" required>
                                <option value="major">Major Arcana</option>
                                <option value="minor">Minor Arcana</option>
                            </select>
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small">Image URL <small>(Optional)</small></label>
                            <input type="url" name="image_path" class="form-control rounded-pill" placeholder="https://example.com/image.png">
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small">Overall Meaning <span class="text-danger">*</span></label>
                            <textarea name="meaning_overall" class="form-control rounded" rows="3" required></textarea>
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small">Love & Relationships Meaning <span class="text-danger">*</span></label>
                            <textarea name="meaning_love" class="form-control rounded" rows="3" required></textarea>
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small">Career & Finance Meaning <span class="text-danger">*</span></label>
                            <textarea name="meaning_career" class="form-control rounded" rows="3" required></textarea>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4 shadow-sm">Save Card</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Card Modal -->
    <div class="modal fade" id="editCardModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form id="editCardForm" method="POST">
                    @csrf @method('PUT')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title">Edit Tarot Card</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 row g-3">
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small text-dark">Card Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editName" class="form-control rounded-pill" required>
                        </div>
                        <div class="col-md-6 mb-1">
                            <label class="form-label fw-semibold small text-dark">Type <span class="text-danger">*</span></label>
                            <select name="type" id="editType" class="form-select rounded-pill" required>
                                <option value="major">Major Arcana</option>
                                <option value="minor">Minor Arcana</option>
                            </select>
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small text-dark">Image URL <small>(Optional)</small></label>
                            <input type="url" name="image_path" id="editImagePath" class="form-control rounded-pill">
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small text-dark">Overall Meaning <span class="text-danger">*</span></label>
                            <textarea name="meaning_overall" id="editMeaningOverall" class="form-control rounded" rows="3" required></textarea>
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small text-dark">Love & Relationships Meaning <span class="text-danger">*</span></label>
                            <textarea name="meaning_love" id="editMeaningLove" class="form-control rounded" rows="3" required></textarea>
                        </div>
                        <div class="col-md-12 mb-1">
                            <label class="form-label fw-semibold small text-dark">Career & Finance Meaning <span class="text-danger">*</span></label>
                            <textarea name="meaning_career" id="editMeaningCareer" class="form-control rounded" rows="3" required></textarea>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-warning text-white rounded-pill px-4 shadow-sm">Update Card</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    @push('scripts')
        <script>
            document.addEventListener('DOMContentLoaded', function() {
                const editModal = document.getElementById('editCardModal');
                if (editModal) {
                    editModal.addEventListener('show.bs.modal', function (event) {
                        const button = event.relatedTarget;
                        const card = JSON.parse(button.getAttribute('data-card'));
                        
                        document.getElementById('editName').value = card.name;
                        document.getElementById('editType').value = card.type;
                        document.getElementById('editImagePath').value = card.image_path || '';
                        document.getElementById('editMeaningOverall').value = card.meaning_overall;
                        document.getElementById('editMeaningLove').value = card.meaning_love;
                        document.getElementById('editMeaningCareer').value = card.meaning_career;
                        
                        document.getElementById('editCardForm').action = `/admin/tarot-cards/${card.id}`;
                    });
                }
            });
        </script>
    @endpush
@endsection
