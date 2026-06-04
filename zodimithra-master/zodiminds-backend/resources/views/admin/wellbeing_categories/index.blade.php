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
                                <h2 class="mb-1 fw-bold text-primary">Wellbeing Categories</h2>
                                <p class="text-muted mb-0">Manage your wellbeing app categories and accessibility</p>
                            </div>
                            <button type="button" class="btn btn-primary rounded-pill px-4 shadow-sm" data-bs-toggle="modal"
                                data-bs-target="#createCategoryModal">
                                <i data-feather="plus" class="me-2" width="18"></i> Add New Category
                            </button>
                        </div>
                    </div>

                    <!-- Categories Table -->
                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th class="ps-4">Icon/Image</th>
                                            <th>Name</th>
                                            <th>Slug</th>
                                            <th>Status</th>
                                            <th>Created</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($categories as $category)
                                            <tr class="category-row">
                                                <td class="ps-4">
                                                    <div class="d-flex align-items-center">
                                                        <div
                                                            class="category-icon bg-light-primary rounded-circle d-flex align-items-center justify-content-center me-2">
                                                            @if($category->icon)
                                                                <img src="{{ asset('storage/' . $category->icon) }}"
                                                                    class="rounded-circle" width="18" height="18"
                                                                    style="object-fit:contain;">
                                                            @else
                                                                <i data-feather="grid" class="text-primary" width="18"></i>
                                                            @endif
                                                        </div>
                                                        @if($category->image)
                                                            <img src="{{ asset('storage/' . $category->image) }}"
                                                                class="rounded shadow-sm" width="40" height="40"
                                                                style="object-fit:cover;">
                                                        @endif
                                                    </div>
                                                </td>
                                                <td>
                                                    <span class="fw-semibold">{{ $category->name }}</span>
                                                </td>
                                                <td><code>{{ $category->slug }}</code></td>
                                                <td>
                                                    @if($category->status)
                                                        <span class="badge bg-success rounded-pill">
                                                            <i data-feather="check-circle" class="me-1" width="14"></i> Active
                                                        </span>
                                                    @else
                                                        <span class="badge bg-secondary rounded-pill">
                                                            <i data-feather="x-circle" class="me-1" width="14"></i> Inactive
                                                        </span>
                                                    @endif
                                                </td>
                                                <td><span
                                                        class="text-muted small">{{ $category->created_at->format('M d, Y') }}</span>
                                                </td>
                                                <td class="text-end pe-4">
                                                    <div class="btn-group" role="group">
                                                        <button
                                                            class="btn btn-sm btn-outline-warning rounded-start-pill edit-category-btn"
                                                            data-bs-toggle="modal" data-bs-target="#editCategoryModal"
                                                            data-category="{{ json_encode($category) }}">
                                                            <i data-feather="edit" width="16"></i>
                                                        </button>

                                                        <form
                                                            action="{{ route('wellbeing-categories.destroy', $category->id) }}"
                                                            method="POST">
                                                            @csrf
                                                            @method('DELETE')
                                                            <button type="submit"
                                                                class="btn btn-sm btn-outline-danger rounded-end-pill"
                                                                onclick="return confirm('Are you sure you want to delete this category?')">
                                                                <i data-feather="trash-2" width="16"></i>
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="6" class="text-center py-5">
                                                    <div class="mb-4">
                                                        <i data-feather="list" class="text-muted" width="64"></i>
                                                    </div>
                                                    <h5 class="text-muted">No wellbeing categories found</h5>
                                                    <p class="text-muted">Get started by creating your first category.</p>
                                                </td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            @if($categories->hasPages())
                                <div class="d-flex justify-content-between align-items-center mt-4">
                                    <p class="mb-0 text-muted small">Showing {{ $categories->firstItem() }} to
                                        {{ $categories->lastItem() }} of {{ $categories->total() }} entries</p>
                                    {{ $categories->links() }}
                                </div>
                            @endif
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Category Modal -->
    <div class="modal fade" id="createCategoryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('wellbeing-categories.store') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <div class="modal-header bg-gradient-primary text-white border-0">
                        <h5 class="modal-title"><i data-feather="plus-circle" class="me-2"></i> Create Wellbeing Category
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Name <span class="text-danger">*</span></label>
                                <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Mantras"
                                    required>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Slug (Optional)</label>
                                <input type="text" name="slug" class="form-control rounded-pill"
                                    placeholder="Auto-generated if blank">
                            </div>
                            <div class="col-md-12">
                                <label class="form-label fw-semibold">Description</label>
                                <textarea name="description" class="form-control rounded-3" rows="3"
                                    placeholder="Category description..."></textarea>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Icon</label>
                                <input type="file" name="icon" class="form-control rounded-pill" accept="image/*">
                                <div class="form-text">Small icon for app display.</div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Main Image</label>
                                <input type="file" name="image" class="form-control rounded-pill" accept="image/*">
                                <div class="form-text">Featured image for the category.</div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Status</label>
                                <select name="status" class="form-select rounded-pill">
                                    <option value="1" selected>Active</option>
                                    <option value="0">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4"
                            data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4 shadow-sm"><i data-feather="check"
                                class="me-2"></i> Create Category</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Category Modal -->
    <div class="modal fade" id="editCategoryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content border-0 shadow-lg">
                <form id="editCategoryForm" method="POST" enctype="multipart/form-data">
                    @csrf @method('PUT')
                    <div class="modal-header bg-gradient-warning text-white border-0">
                        <h5 class="modal-title"><i data-feather="edit" class="me-2"></i> Edit Category</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Name <span class="text-danger">*</span></label>
                                <input type="text" name="name" id="editName" class="form-control rounded-pill" required>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Slug (Optional)</label>
                                <input type="text" name="slug" id="editSlug" class="form-control rounded-pill">
                            </div>
                            <div class="col-md-12">
                                <label class="form-label fw-semibold">Description</label>
                                <textarea name="description" id="editDescription" class="form-control rounded-3"
                                    rows="3"></textarea>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Icon</label>
                                <div id="currentIcon" class="mb-2"></div>
                                <input type="file" name="icon" class="form-control rounded-pill" accept="image/*">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-semibold">Main Image</label>
                                <div id="currentImage" class="mb-2"></div>
                                <input type="file" name="image" class="form-control rounded-pill" accept="image/*">
                            </div>
                            <div class="col-md-6">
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
                                class="me-2"></i> Update Category</button>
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

        .category-row:hover {
            background-color: #f8f9fa;
            transform: translateX(4px);
            transition: all 0.2s;
        }

        .category-icon {
            width: 36px;
            height: 36px;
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
    </style>

    @push('scripts')
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                if (typeof feather !== 'undefined') { feather.replace(); }

                const editModal = document.getElementById('editCategoryModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const category = JSON.parse(event.relatedTarget.getAttribute('data-category'));

                    document.getElementById('editName').value = category.name;
                    document.getElementById('editSlug').value = category.slug;
                    document.getElementById('editDescription').value = category.description || '';
                    document.getElementById('editStatus').value = category.status ? "1" : "0";

                    document.getElementById('editCategoryForm').action = `/wellbeing-categories/${category.id}`;

                    const currentIcon = document.getElementById('currentIcon');
                    currentIcon.innerHTML = category.icon
                        ? `<img src="/storage/${category.icon}" width="40" class="rounded border">`
                        : '<small class="text-muted">No icon</small>';

                    const currentImg = document.getElementById('currentImage');
                    currentImg.innerHTML = category.image
                        ? `<img src="/storage/${category.image}" width="60" class="rounded border">`
                        : '<small class="text-muted">No image</small>';

                    feather.replace();
                });
            });
        </script>
    @endpush
@endsection