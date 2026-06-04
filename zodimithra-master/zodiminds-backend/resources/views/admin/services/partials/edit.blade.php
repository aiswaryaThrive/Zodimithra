<div class="modal fade" id="editServiceModal" tabindex="-1" aria-labelledby="editServiceModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="editServiceModalLabel">Edit Service</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form id="editServiceForm" method="POST" enctype="multipart/form-data">
                @csrf
                @method('PUT')
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Service Title <span class="text-danger">*</span></label>
                            <input type="text" name="name" id="editServiceTitle" class="form-control" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Status</label>
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" name="is_active" id="editServiceIsActive">
                                <label class="form-check-label" for="editServiceIsActive">Active Service</label>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Description</label>
                            <textarea name="description" id="editServiceDescription" class="form-control" rows="3"></textarea>
                        </div>
                        <div class="col-md-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Service Image</label>
                            <input type="file" name="image" class="form-control" accept="image/*">
                            <div class="form-text">Recommended: 600x400px, max 2MB</div>
                            <div id="currentServiceImage" class="mt-2"></div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Service</button>
                </div>
            </form>
        </div>
    </div>
</div>
