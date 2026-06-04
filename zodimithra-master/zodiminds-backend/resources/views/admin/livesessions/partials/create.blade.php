<div class="modal fade" id="createLiveSessionModal" tabindex="-1" aria-labelledby="createLiveSessionModalLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="createLiveSessionModalLabel">Create New Live Session</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form action="{{ route('livesession.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-body">
                    <div class="row">

                        <!-- Title -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Session Title <span
                                    class="text-danger">*</span></label>
                            <input type="text" name="title" class="form-control" placeholder="Enter session title"
                                required>
                        </div>

                        <!-- Start Time -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Start Time <span
                                    class="text-danger">*</span></label>
                            <input type="datetime-local" name="start_time" class="form-control" required>
                        </div>

                        <!-- End Time -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">End Time <span class="text-danger">*</span></label>
                            <input type="datetime-local" name="end_time" class="form-control" required>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Select Astrologer <span class="text-danger">*</span></label>
                            <select name="author_id" class="form-select" required>
                                <option value="">Select an astrologer</option>
                                @foreach($astrologers as $astrologer)
                                    <option value="{{ $astrologer->id }}">{{ $astrologer->user->name ?? 'Unknown' }}</option>
                                @endforeach
                            </select>
                        </div>

                        <!-- Price -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Price (Rs)</label>
                            <input type="number" name="price" class="form-control" min="0" step="0.01" value="0.00">
                        </div>



                        <!-- Paid / Free -->
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Paid Session</label>
                            <div class="form-check form-switch">
                                <input type="hidden" name="is_paid" value="0">
                                <input class="form-check-input" type="checkbox" name="is_paid"
                                    id="createLiveSessionIsPaid" value="1">
                                <label class="form-check-label" for="createLiveSessionIsPaid">Yes, this is a paid
                                    session</label>
                            </div>
                        </div>

                        <!-- Description -->
                        <div class="col-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Description</label>
                            <textarea name="description" class="form-control" rows="3"
                                placeholder="Enter session description"></textarea>
                        </div>

                        <!-- Thumbnail -->
                        <div class="col-md-12 mb-3">
                            <label class="form-label fw-medium text-dark mb-2">Thumbnail</label>
                            <input type="file" name="thumbnail" class="form-control" accept="image/*">
                            <div class="form-text">Recommended: 600x400px, max 2MB</div>
                        </div>

                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Create Live Session</button>
                </div>
            </form>
        </div>
    </div>
</div>

@push('scripts')
    <script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
    <link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />

    <script>
        $(document).ready(function () {
            $('select[name="tags[]"]').select2({
                placeholder: "Select tags",
                allowClear: true,
                width: '100%'
            });
        });
    </script>
@endpush