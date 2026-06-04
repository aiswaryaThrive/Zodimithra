@extends('layouts.app')
@section('content')
<div class="page-wrapper">
    <div class="container-fluid">
        <!-- Header Section -->
        <div class="row mb-4">
            <div class="col-12">
                <div class="card shadow-lg border-0">
                    <div class="card-body p-4">
                        <div class="d-flex align-items-center justify-content-between">
                            <div>
                                <h2 class="mb-1 fw-bold text-primary">Tags Management</h2>
                                <p class="text-muted mb-0">Create and manage content tags for better organization</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row">
            <!-- Tag List -->
            <div class="col-xl-8 col-lg-7">
                <div class="card shadow-sm border-0 mb-4">
                    <div class="card-header bg-transparent border-0 p-4 pb-2">
                        <h4 class="card-title mb-0">Tag List</h4>
                        <p class="text-muted mb-0">Manage existing tags and their status</p>
                    </div>
                    <div class="card-body p-4 pt-2">
                        <!-- Search -->
                        <div class="row align-items-center mb-4">
                            <div class="col-md-6">
                                <div class="input-group">
                                    <span class="input-group-text bg-light border-end-0">
                                        <i class="bi bi-search text-muted"></i>
                                    </span>
                                    <input type="text" name="search" id="tagSearch" class="form-control border-start-0 rounded-end-pill"
                                           placeholder="Search tags..." value="{{ request('search') }}">
                                </div>
                            </div>
                            <div class="col-md-6 text-end">
                                <span class="badge bg-light text-dark">
                                    {{ $tags->total() }} tag(s) found
                                </span>
                            </div>
                        </div>

                        <!-- Table -->
                        <div class="table-responsive">
                            <table class="table table-hover align-middle">
                                <thead class="table-light">
                                    <tr>
                                        <th class="ps-4">Name</th>
                                        <th>Status</th>
                                        <th class="text-end pe-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @forelse ($tags as $tag)
                                        <tr class="tag-row">
                                            <td class="ps-4">
                                                <div class="d-flex align-items-center">
                                                    <div class="tag-icon bg-light-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                                                        <i class="bi bi-tag-fill text-primary"></i>
                                                    </div>
                                                    <div>
                                                        <h6 class="mb-0 fw-semibold">{{ $tag->name }}</h6>
                                                        <small class="text-muted">Created {{ $tag->created_at->diffForHumans() }}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span class="badge rounded-pill {{ $tag->status === 'active' ? 'bg-success' : 'bg-secondary' }}">
                                                    <i class="bi bi-circle-fill me-1" style="font-size: 6px;"></i>
                                                    {{ ucfirst($tag->status) }}
                                                </span>
                                            </td>
                                            <td class="text-end pe-4">
                                                <div class="btn-group" role="group">
                                                    <!-- Edit Button -->
                                                    <button class="btn btn-sm btn-outline-warning rounded-start-pill editBtn"
                                                            data-id="{{ $tag->id }}"
                                                            data-name="{{ $tag->name }}"
                                                            data-status="{{ $tag->status }}"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#editTagModal">
                                                        <i class="bi bi-pencil me-1"></i> Edit
                                                    </button>

                                                    <!-- Delete -->
                                                    <form action="{{ route('tags.destroy', $tag->id) }}" method="POST" class="d-inline">
                                                        @csrf
                                                        @method('DELETE')
                                                        <button type="submit" class="btn btn-sm btn-outline-danger rounded-end-pill" 
                                                                onclick="return confirm('Are you sure you want to delete this tag?');">
                                                            <i class="bi bi-trash me-1"></i> Delete
                                                        </button>
                                                    </form>
                                                </div>
                                            </td>
                                        </tr>
                                    @empty
                                        <tr>
                                            <td colspan="3" class="text-center py-5">
                                                <div class="empty-state">
                                                    <i class="bi bi-tag display-1 text-muted"></i>
                                                    <h5 class="text-muted mt-3">No tags found</h5>
                                                    <p class="text-muted">Create your first tag to get started</p>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforelse
                                </tbody>
                            </table>
                        </div>

                        <!-- Pagination -->
                        @if($tags->hasPages())
                        <div class="d-flex justify-content-between align-items-center mt-4">
                            <div class="text-muted">
                                Showing {{ $tags->firstItem() }} to {{ $tags->lastItem() }} of {{ $tags->total() }} entries
                            </div>
                            <nav aria-label="Tags pagination">
                                {{ $tags->withQueryString()->links() }}
                            </nav>
                        </div>
                        @endif
                    </div>
                </div>
            </div>

            <!-- Create Tag Form -->
            <div class="col-xl-4 col-lg-5">
                <div class="card shadow-sm border-0 sticky-top" style="top: 20px;">
                    <div class="card-header bg-gradient-primary text-white border-0">
                        <h4 class="card-title mb-0"><i class="bi bi-plus-circle me-2"></i>Create New Tag</h4>
                    </div>
                    <div class="card-body p-4">
                        <form action="{{ route('tags.store') }}" method="POST" id="createTagForm">
                            @csrf
                            <div class="mb-4">
                                <label for="tagName" class="form-label fw-semibold">Tag Name</label>
                                <div class="input-group">
                                    <span class="input-group-text bg-light">
                                        <i class="bi bi-tag text-muted"></i>
                                    </span>
                                    <input type="text" class="form-control rounded-end-pill" name="name" id="tagName" 
                                           placeholder="Enter tag name" required>
                                </div>
                                <div class="form-text">Keep it short and descriptive</div>
                            </div>
                            
                            <div class="mb-4">
                                <label class="form-label fw-semibold">Status</label>
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" name="status" 
                                           id="tagStatusToggle" value="active" checked>
                                    <label class="form-check-label" for="tagStatusToggle">
                                        <span class="status-label active">Active</span>
                                        <span class="status-label inactive" style="display:none;">Inactive</span>
                                    </label>
                                </div>
                                <div class="form-text">Inactive tags won't be available for new content</div>
                            </div>
                            
                            <button type="submit" class="btn btn-primary w-100 rounded-pill py-2">
                                <i class="bi bi-check-lg me-2"></i> Create Tag
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Edit Tag Modal -->
<div class="modal fade" id="editTagModal" tabindex="-1" aria-labelledby="editTagModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg">
            <form id="editTagForm" method="POST">
                @csrf
                @method('PUT')
                <div class="modal-header bg-gradient-warning text-white border-0">
                    <h5 class="modal-title" id="editTagModalLabel">
                        <i class="bi bi-pencil-square me-2"></i>Edit Tag
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="mb-4">
                        <label for="editTagName" class="form-label fw-semibold">Tag Name</label>
                        <input type="text" class="form-control rounded-pill" name="name" id="editTagName" required>
                    </div>
                    <div class="mb-4">
                        <label class="form-label fw-semibold">Status</label>
                        <div class="form-check form-switch">
                            <input type="hidden" name="status" value="inactive">
                            <input class="form-check-input" type="checkbox" name="status" id="editTagStatus" value="active">
                            <label class="form-check-label" for="editTagStatus">
                                <span class="status-label active">Active</span>
                                <span class="status-label inactive" style="display:none;">Inactive</span>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-warning rounded-pill px-4">
                        <i class="bi bi-check-lg me-2"></i> Update Tag
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
document.addEventListener("DOMContentLoaded", function () {
    // Initialize status toggle labels
    function initializeStatusToggles() {
        document.querySelectorAll('.form-check-input').forEach(toggle => {
            updateStatusLabel(toggle);
            
            toggle.addEventListener('change', function() {
                updateStatusLabel(this);
            });
        });
    }

    function updateStatusLabel(toggle) {
        const formCheck = toggle.closest(".form-check");
        const activeLabel = formCheck.querySelector(".status-label.active");
        const inactiveLabel = formCheck.querySelector(".status-label.inactive");

        if (toggle.checked) {
            activeLabel.style.display = "inline";
            inactiveLabel.style.display = "none";
            toggle.value = "active";
        } else {
            activeLabel.style.display = "none";
            inactiveLabel.style.display = "inline";
            toggle.value = "inactive";
        }
    }

    // Edit tag functionality
    const editButtons = document.querySelectorAll(".editBtn");
    const editForm = document.getElementById("editTagForm");
    const editNameInput = document.getElementById("editTagName");
    const editStatusToggle = document.getElementById("editTagStatus");

    editButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            const id = this.dataset.id;
            const name = this.dataset.name;
            const status = this.dataset.status;

            editNameInput.value = name;
            editStatusToggle.checked = (status === "active");
            updateStatusLabel(editStatusToggle);

            editForm.action = `/tags/${id}`;
        });
    });

    // Search functionality with debounce
    const searchInput = document.getElementById("tagSearch");
    const tableBody = document.querySelector("table tbody");
    let searchTimeout = null;

    searchInput.addEventListener("keyup", function () {
        clearTimeout(searchTimeout);

        searchTimeout = setTimeout(() => {
            const query = this.value;
            performSearch(query);
        }, 500);
    });

    function performSearch(query) {
        // Show loading state
        tableBody.innerHTML = `
            <tr>
                <td colspan="3" class="text-center py-4">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="text-muted mt-2">Searching tags...</p>
                </td>
            </tr>
        `;

        fetch(`{{ route('tags.index') }}?search=${encodeURIComponent(query)}`, {
            headers: {
                "X-Requested-With": "XMLHttpRequest"
            }
        })
        .then(response => response.text())
        .then(html => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, "text/html");
            const newTbody = doc.querySelector("table tbody");
            
            if (newTbody) {
                tableBody.innerHTML = newTbody.innerHTML;
            }
        })
        .catch(error => {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="3" class="text-center py-4 text-danger">
                        <i class="bi bi-exclamation-triangle me-2"></i>
                        Error searching tags. Please try again.
                    </td>
                </tr>
            `;
        });
    }

    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', function() {
        window.location.reload();
    });

    // Form validation
    document.getElementById('createTagForm').addEventListener('submit', function(e) {
        const nameInput = document.getElementById('tagName');
        if (nameInput.value.trim() === '') {
            e.preventDefault();
            nameInput.focus();
            showToast('Please enter a tag name', 'warning');
        }
    });

    // Initialize everything
    initializeStatusToggles();

    // Add hover effects
    document.querySelectorAll('.tag-row').forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(4px)';
            this.style.transition = 'all 0.2s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// Toast notification function
function showToast(message, type = 'info') {
    // You can implement a toast notification system here
    console.log(`${type.toUpperCase()}: ${message}`);
}
</script>
@endpush

@push('styles')
<style>
.card {
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

.card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
}

.tag-icon {
    width: 40px;
    height: 40px;
}

.bg-gradient-primary {
    background: linear-gradient(135deg, #6d28d9 0%, #5b21b6 100%) !important;
}

.bg-gradient-warning {
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
}

.bg-light-primary {
    background-color: rgba(109, 40, 217, 0.1) !important;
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

.form-control, .form-select {
    border: 2px solid #e2e8f0;
    padding: 0.5rem 1rem;
}

.form-control:focus, .form-select:focus {
    border-color: #6d28d9;
    box-shadow: 0 0 0 3px rgba(109, 40, 217, 0.1);
}

.btn {
    font-weight: 500;
    transition: all 0.2s ease;
}

.btn:hover {
    transform: translateY(-1px);
}

.modal-content {
    border-radius: 1rem;
    overflow: hidden;
}

.empty-state {
    text-align: center;
    padding: 2rem 1rem;
}

.sticky-top {
    position: sticky;
    z-index: 10;
}

.page-item.active .page-link {
    background-color: #6d28d9;
    border-color: #6d28d9;
}

.page-link {
    color: #6d28d9;
    border: 1px solid #dee2e6;
    margin: 0 2px;
    border-radius: 8px !important;
}

.page-link:hover {
    color: #5b21b6;
    background-color: #f8f9fa;
    border-color: #dee2e6;
}
</style>
@endpush