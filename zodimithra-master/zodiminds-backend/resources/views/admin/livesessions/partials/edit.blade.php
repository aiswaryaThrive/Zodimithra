<div class="modal fade" id="editLiveSessionModal" tabindex="-1" aria-labelledby="editLiveSessionModalLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="editLiveSessionModalLabel">Edit Live Session</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form id="editLiveSessionForm" method="POST" enctype="multipart/form-data">
                @csrf
                @method('PUT')
                <div class="modal-body">
                    <div class="row">
                        <!-- Title -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Session Title <span
                                    class="text-danger">*</span></label>
                            <input type="text" name="title" id="editTitle" class="form-control" required>
                        </div>

                        <!-- Author (Astrologer) -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Select Astrologer <span class="text-danger">*</span></label>
                            <select name="author_id" id="editAuthorId" class="form-select" required>
                                <option value="">Select an astrologer</option>
                                @foreach($astrologers as $astrologer)
                                    <option value="{{ $astrologer->id }}">{{ $astrologer->user->name ?? 'Unknown' }}</option>
                                @endforeach
                            </select>
                        </div>

                        <!-- Start Time -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Start Time <span
                                    class="text-danger">*</span></label>
                            <input type="datetime-local" name="start_time" id="editStartTime" class="form-control"
                                required>
                        </div>

                        <!-- End Time -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">End Time <span class="text-danger">*</span></label>
                            <input type="datetime-local" name="end_time" id="editEndTime" class="form-control" required>
                        </div>


                        <!-- Paid / Free -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Paid Session</label>
                            <div class="form-check form-switch">
                                <input type="hidden" name="is_paid" value="0">
                                <input class="form-check-input" type="checkbox" name="is_paid" id="editIsPaid"
                                    value="1">
                                <label class="form-check-label" for="editIsPaid">Yes, this is a paid session</label>
                            </div>
                        </div>

                        <!-- Description -->
                        <div class="col-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Description</label>
                            <textarea name="description" id="editDescription" class="form-control" rows="3"></textarea>
                        </div>

                        <!-- Thumbnail -->
                        <div class="col-md-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Thumbnail</label>
                            <div id="currentThumb" class="mb-2"></div>
                            <input type="file" name="thumbnail" class="form-control" accept="image/*">
                        </div>

                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Live Session</button>
                </div>
            </form>
        </div>
    </div>
</div>