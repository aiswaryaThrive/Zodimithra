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
                                    <h2 class="mb-1 fw-bold text-primary">Specializations Management</h2>
                                    <p class="text-muted mb-0">Manage astrologer specializations and areas of expertise</p>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <div class="row">
                <!-- Specialization List -->
                <div class="col-xl-8 col-lg-7">
                    <div class="card shadow-sm border-0 mb-4">
                        <div class="card-header bg-transparent border-0 p-4 pb-2">
                            <h4 class="card-title mb-0">Specialization List</h4>
                            <p class="text-muted mb-0">Manage existing specializations</p>
                        </div>
                        <div class="card-body p-4 pt-2">
                            <!-- Search -->
                            <div class="row align-items-center mb-4">
                                <div class="col-md-6">
                                    <div class="input-group">
                                        <span class="input-group-text bg-light border-end-0">
                                            <i class="bi bi-search text-muted"></i>
                                        </span>
                                        <input type="text" name="search" id="specializationSearch"
                                            class="form-control border-start-0 rounded-end-pill"
                                            placeholder="Search specializations..." value="{{ request('search') }}">
                                    </div>
                                </div>
                                <div class="col-md-6 text-end">
                                    <span class="badge bg-light text-dark">
                                        {{ $specializations->total() }} specialization(s) found
                                    </span>
                                </div>
                            </div>

                            <!-- Table -->
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th class="ps-4">Name</th>
                                            <th>Image</th>
                                            <th>Description</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse ($specializations as $specialization)
                                            <tr class="specialization-row">
                                                <td class="ps-4">
                                                    <div class="d-flex align-items-center">
                                                        <div
                                                            class="spec-icon bg-light-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                                                            <i class="bi bi-stars text-primary"></i>
                                                        </div>
                                                        <div>
                                                            <h6 class="mb-0 fw-semibold">{{ $specialization->name }}</h6>
                                                            <small class="text-muted">
                                                                Created
                                                                {{ $specialization->created_at ? $specialization->created_at->diffForHumans() : 'N/A' }}
                                                            </small>

                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    @if($specialization->image)
                                                        <img src="{{ asset('storage/' . $specialization->image) }}"
                                                            alt="{{ $specialization->name }}" class="rounded"
                                                            style="width: 40px; height: 40px; object-fit: cover;">
                                                    @else
                                                        <span class="text-muted">—</span>
                                                    @endif
                                                </td>
                                                <td>
                                                    <div class="description-container">
                                                        <p class="mb-0 text-muted description-text">
                                                            {{ Str::limit($specialization->description, 80, '...') }}
                                                            @if(strlen($specialization->description) > 80)
                                                                <a href="javascript:void(0)"
                                                                    class="read-more-toggle text-primary ms-1">
                                                                    Read more
                                                                </a>
                                                            @endif
                                                        </p>
                                                        <p class="mb-0 text-muted description-full" style="display: none;">
                                                            {{ $specialization->description }}
                                                            <a href="javascript:void(0)"
                                                                class="read-less-toggle text-primary ms-1">
                                                                Show less
                                                            </a>
                                                        </p>
                                                    </div>
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group" role="group">
                                                        <!-- Edit Button -->
                                                        <button
                                                            class="btn btn-sm btn-outline-warning rounded-start-pill editBtn"
                                                            data-id="{{ $specialization->id }}"
                                                            data-name="{{ $specialization->name }}"
                                                            data-description="{{ $specialization->description }}"
                                                            data-image="{{ $specialization->image ? asset('storage/' . $specialization->image) : '' }}"
                                                            data-bs-toggle="modal" data-bs-target="#editSpecializationModal">
                                                            <i class="bi bi-pencil me-1"></i> Edit
                                                        </button>

                                                        <!-- Delete -->
                                                        <form action="{{ route('spec.destroy', $specialization->id) }}"
                                                            method="POST" class="d-inline">
                                                            @csrf
                                                            @method('DELETE')
                                                            <button type="submit"
                                                                class="btn btn-sm btn-outline-danger rounded-end-pill"
                                                                onclick="return confirm('Are you sure you want to delete this specialization?');">
                                                                <i class="bi bi-trash me-1"></i> Delete
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="4" class="text-center py-5">
                                                    <div class="empty-state">
                                                        <i class="bi bi-stars display-1 text-muted"></i>
                                                        <h5 class="text-muted mt-3">No specializations found</h5>
                                                        <p class="text-muted">Create your first specialization to get started
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>

                            <!-- Pagination -->
                            @if($specializations->hasPages())
                                <div class="d-flex justify-content-between align-items-center mt-4">
                                    <div class="text-muted">
                                        Showing {{ $specializations->firstItem() }} to {{ $specializations->lastItem() }} of
                                        {{ $specializations->total() }} entries
                                    </div>
                                    <nav aria-label="Specializations pagination">
                                        {{ $specializations->withQueryString()->links() }}
                                    </nav>
                                </div>
                            @endif
                        </div>
                    </div>
                </div>

                <!-- Create Specialization Form -->
                <div class="col-xl-4 col-lg-5">
                    <div class="card shadow-sm border-0 sticky-top" style="top: 20px;">
                        <div class="card-header bg-gradient-primary text-white border-0">
                            <h4 class="card-title mb-0"><i class="bi bi-plus-circle me-2"></i>Create New Specialization</h4>
                        </div>
                        <div class="card-body p-4">
                            <form action="{{ route('spec.store') }}" method="POST" id="createSpecializationForm"
                                enctype="multipart/form-data">
                                @csrf
                                <div class="mb-4">
                                    <label for="specializationName" class="form-label fw-semibold">Specialization
                                        Name</label>
                                    <div class="input-group">
                                        <span class="input-group-text bg-light">
                                            <i class="bi bi-tag text-muted"></i>
                                        </span>
                                        <input type="text" class="form-control rounded-end-pill" name="name"
                                            id="specializationName" placeholder="e.g., Vedic Astrology" required>
                                    </div>
                                    <div class="form-text">Enter a clear and descriptive name</div>
                                </div>

                                <div class="mb-4">
                                    <label for="specializationDescription"
                                        class="form-label fw-semibold">Description</label>
                                    <textarea class="form-control rounded-3" name="description"
                                        id="specializationDescription" rows="4"
                                        placeholder="Describe this specialization area..."></textarea>
                                    <div class="form-text">Brief description of what this specialization entails</div>
                                </div>

                                <div class="mb-4">
                                    <label for="specializationImage" class="form-label fw-semibold">Image</label>
                                    <input type="file" class="form-control" name="image" id="specializationImage"
                                        accept="image/*">
                                    <div class="form-text">Upload an icon/image for this specialization (JPG, PNG, WebP, max
                                        2MB)</div>
                                </div>

                                <button type="submit" class="btn btn-primary w-100 rounded-pill py-2">
                                    <i class="bi bi-check-lg me-2"></i> Create Specialization
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Edit Specialization Modal -->
    <div class="modal fade" id="editSpecializationModal" tabindex="-1" aria-labelledby="editSpecializationModalLabel"
        aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form id="editSpecializationForm" method="POST" enctype="multipart/form-data">
                    @csrf
                    @method('PUT')
                    <div class="modal-header bg-gradient-warning text-white border-0">
                        <h5 class="modal-title" id="editSpecializationModalLabel">
                            <i class="bi bi-pencil-square me-2"></i>Edit Specialization
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-4">
                            <label for="editSpecializationName" class="form-label fw-semibold">Specialization Name</label>
                            <input type="text" class="form-control rounded-pill" name="name" id="editSpecializationName"
                                required>
                        </div>
                        <div class="mb-4">
                            <label for="editSpecializationDescription" class="form-label fw-semibold">Description</label>
                            <textarea class="form-control rounded-3" name="description" id="editSpecializationDescription"
                                rows="5" required></textarea>
                        </div>
                        <div class="mb-4">
                            <label for="editSpecializationImage" class="form-label fw-semibold">Image</label>
                            <div id="currentImagePreview" class="mb-2" style="display: none;">
                                <img id="currentImageTag" src="" alt="Current" class="rounded"
                                    style="width: 60px; height: 60px; object-fit: cover;">
                                <small class="text-muted ms-2">Current image</small>
                            </div>
                            <input type="file" class="form-control" name="image" id="editSpecializationImage"
                                accept="image/*">
                            <div class="form-text">Upload a new image to replace the current one</div>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4"
                            data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-warning rounded-pill px-4">
                            <i class="bi bi-check-lg me-2"></i> Update Specialization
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
            // Read More/Less functionality
            function initReadMore() {
                document.querySelectorAll('.read-more-toggle').forEach(button => {
                    button.addEventListener('click', function () {
                        const container = this.closest('.description-container');
                        const shortText = container.querySelector('.description-text');
                        const fullText = container.querySelector('.description-full');

                        shortText.style.display = 'none';
                        fullText.style.display = 'block';
                    });
                });

                document.querySelectorAll('.read-less-toggle').forEach(button => {
                    button.addEventListener('click', function () {
                        const container = this.closest('.description-container');
                        const shortText = container.querySelector('.description-text');
                        const fullText = container.querySelector('.description-full');

                        fullText.style.display = 'none';
                        shortText.style.display = 'block';
                    });
                });
            }

            // Edit specialization functionality
            const editButtons = document.querySelectorAll(".editBtn");
            const editForm = document.getElementById("editSpecializationForm");
            const editNameInput = document.getElementById("editSpecializationName");
            const editDescriptionInput = document.getElementById("editSpecializationDescription");

            editButtons.forEach(btn => {
                btn.addEventListener("click", function () {
                    const id = this.dataset.id;
                    const name = this.dataset.name;
                    const description = this.dataset.description;
                    const image = this.dataset.image;

                    editNameInput.value = name;
                    editDescriptionInput.value = description;
                    editForm.action = `/spec/${id}`;

                    const imagePreview = document.getElementById('currentImagePreview');
                    const imageTag = document.getElementById('currentImageTag');
                    if (image) {
                        imageTag.src = image;
                        imagePreview.style.display = 'block';
                    } else {
                        imagePreview.style.display = 'none';
                    }
                });
            });

            // Search functionality with debounce
            const searchInput = document.getElementById("specializationSearch");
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
                        <p class="text-muted mt-2">Searching specializations...</p>
                    </td>
                </tr>
            `;

                fetch(`{{ route('spec.index') }}?search=${encodeURIComponent(query)}`, {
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
                            initReadMore(); // Reinitialize read more functionality
                        }
                    })
                    .catch(error => {
                        tableBody.innerHTML = `
                    <tr>
                        <td colspan="3" class="text-center py-4 text-danger">
                            <i class="bi bi-exclamation-triangle me-2"></i>
                            Error searching specializations. Please try again.
                        </td>
                    </tr>
                `;
                    });
            }

            // Refresh button
            document.getElementById('refreshBtn').addEventListener('click', function () {
                window.location.reload();
            });

            // Form validation
            document.getElementById('createSpecializationForm').addEventListener('submit', function (e) {
                const nameInput = document.getElementById('specializationName');
                if (nameInput.value.trim() === '') {
                    e.preventDefault();
                    nameInput.focus();
                    showToast('Please enter a specialization name', 'warning');
                }
            });

            // Add hover effects
            document.querySelectorAll('.specialization-row').forEach(row => {
                row.addEventListener('mouseenter', function () {
                    this.style.transform = 'translateX(4px)';
                    this.style.transition = 'all 0.2s ease';
                });

                row.addEventListener('mouseleave', function () {
                    this.style.transform = 'translateX(0)';
                });
            });

            // Character counter for description
            const descriptionInput = document.getElementById('specializationDescription');
            if (descriptionInput) {
                descriptionInput.addEventListener('input', function () {
                    const charCount = this.value.length;
                    const counter = this.parentElement.querySelector('.char-counter') ||
                        createCharCounter(this.parentElement);
                    counter.textContent = `${charCount} characters`;

                    if (charCount > 200) {
                        counter.classList.add('text-warning');
                    } else {
                        counter.classList.remove('text-warning');
                    }
                });
            }

            function createCharCounter(parent) {
                const counter = document.createElement('div');
                counter.className = 'form-text char-counter';
                counter.textContent = '0 characters';
                parent.appendChild(counter);
                return counter;
            }

            // Initialize everything
            initReadMore();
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

        .spec-icon {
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

        .bg-light-success {
            background-color: rgba(16, 185, 129, 0.1) !important;
        }

        .bg-light-info {
            background-color: rgba(59, 130, 246, 0.1) !important;
        }

        .bg-light-warning {
            background-color: rgba(245, 158, 11, 0.1) !important;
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

        .form-control,
        .form-select {
            border: 2px solid #e2e8f0;
            padding: 0.5rem 1rem;
        }

        .form-control:focus,
        .form-select:focus {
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

        .read-more-toggle,
        .read-less-toggle {
            cursor: pointer;
            font-weight: 500;
            text-decoration: none;
        }

        .read-more-toggle:hover,
        .read-less-toggle:hover {
            text-decoration: underline;
        }

        .description-text,
        .description-full {
            line-height: 1.5;
        }

        .avatar-sm {
            width: 40px;
            height: 40px;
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

        .char-counter.text-warning {
            font-weight: 600;
        }
    </style>
@endpush