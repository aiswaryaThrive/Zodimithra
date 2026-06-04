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
                                <h2 class="mb-1 fw-bold text-primary">Mantra Categories</h2>
                                <p class="text-muted mb-0">Manage categories for your spiritual mantras</p>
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
                                            <th class="ps-4">ID</th>
                                            <th>Name</th>
                                            <th>Created</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($categories as $category)
                                            <tr class="category-row">
                                                <td class="ps-4 text-muted small">#{{ $category->id }}</td>
                                                <td>
                                                    <span class="fw-semibold">{{ $category->name }}</span>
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
                                                            action="{{ route('admin.mantra-categories.destroy', $category->id) }}"
                                                            method="POST" class="d-inline">
                                                            @csrf
                                                            @method('DELETE')
                                                            <button type="submit"
                                                                class="btn btn-sm btn-outline-danger rounded-end-pill"
                                                                onclick="return confirm('Are you sure?')">
                                                                <i data-feather="trash-2" width="16"></i>
                                                            </button>
                                                        </form>
                                                    </div>
                                                </td>
                                            </tr>
                                        @empty
                                            <tr>
                                                <td colspan="4" class="text-center py-5 text-muted">No categories found.</td>
                                            </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                            <div class="mt-4">
                                {{ $categories->links() }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Create Category Modal -->
    <div class="modal fade" id="createCategoryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form action="{{ route('admin.mantra-categories.store') }}" method="POST">
                    @csrf
                    <div class="modal-header bg-primary text-white border-0">
                        <h5 class="modal-title">Create Category</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Category Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control rounded-pill" placeholder="e.g., Relationships" required>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary rounded-pill px-4">Create</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Category Modal -->
    <div class="modal fade" id="editCategoryModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content border-0 shadow-lg">
                <form id="editCategoryForm" method="POST">
                    @csrf @method('PUT')
                    <div class="modal-header bg-warning text-white border-0">
                        <h5 class="modal-title text-white">Edit Category</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-semibold">Category Name <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editName" class="form-control rounded-pill" required>
                        </div>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-warning rounded-pill px-4 text-white">Update</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    @push('scripts')
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                const editModal = document.getElementById('editCategoryModal');
                editModal.addEventListener('show.bs.modal', function (event) {
                    const category = JSON.parse(event.relatedTarget.getAttribute('data-category'));
                    document.getElementById('editName').value = category.name;
                    document.getElementById('editCategoryForm').action = `/admin/mantra-categories/${category.id}`;
                });
            });
        </script>
    @endpush
@endsection
