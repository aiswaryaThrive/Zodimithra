<div class="modal fade" id="createServiceModal" tabindex="-1" aria-labelledby="createServiceModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="createServiceModalLabel">Create New Service</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form action="{{ route('services.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Service Title <span class="text-danger">*</span></label>
                            <input type="text" name="name" class="form-control" placeholder="Enter service title" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Status</label>
                            <div class="form-check form-switch">
                                <input type="hidden" name="is_active" value="0">
                                <input class="form-check-input" type="checkbox" name="is_active" id="createServiceIsActive" value="1" checked >
                                <label class="form-check-label" for="createServiceIsActive">Active Service</label>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Description</label>
                            <textarea name="description" class="form-control" rows="3" placeholder="Enter service description" required></textarea>
                        </div>
                        <div class="col-md-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Service Image</label>
                            <input type="file" name="image" class="form-control" accept="image/*" required>
                            <div class="form-text">Recommended: 600x400px, max 2MB</div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Create Service</button>
                </div>
            </form>
        </div>
    </div>
</div>
