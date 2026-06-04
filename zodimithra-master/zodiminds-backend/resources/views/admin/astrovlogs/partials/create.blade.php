<div class="modal fade" id="createAstrovlogModal" tabindex="-1" aria-labelledby="createAstrovlogModalLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content border-0 shadow">
            <div class="modal-header bg-light border-0">
                <h5 class="modal-title fw-bold" id="createAstrovlogModalLabel">Create New Astrovlog</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form action="{{ route('astrovlogs.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="modal-body p-4">
                    <!-- Basic Information -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="title" class="form-label fw-medium text-dark">Title <span
                                    class="text-danger">*</span></label>
                            <input type="text" class="form-control bg-light border-0" id="title" name="title" required
                                placeholder="e.g. Venus Transit 2026">
                        </div>

                        <div class="col-md-6 mb-3">
                            <label for="publish_date" class="form-label fw-medium text-dark">Publish Date</label>
                            <input type="date" class="form-control bg-light border-0" id="publish_date" name="publish_date"
                                value="{{ date('Y-m-d') }}">
                        </div>
                    </div>

                    <!-- Description -->
                    <div class="mb-3">
                        <label for="description" class="form-label fw-medium text-dark">Description</label>
                        <textarea class="form-control bg-light border-0" id="description" name="description" rows="3"
                            placeholder="Enter video description here..."></textarea>
                    </div>

                    <!-- Video Upload Options -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="video" class="form-label fw-medium text-dark">Upload Video File</label>
                            <input type="file" class="form-control bg-light border-0" id="video" name="video"
                                accept=".mp4,.webm,.avi,.mov,.mkv">
                            <small class="text-muted">Max 512MB (MP4, WebM, AVI, MOV, MKV). Videos over 10MB will be automatically compressed to under 10MB.</small>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label for="video_url" class="form-label fw-medium text-dark">OR External Video URL</label>
                            <input type="url" class="form-control bg-light border-0" id="video_url" name="video_url"
                                placeholder="https://...">
                        </div>
                    </div>

                    <!-- Host & Categories -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="astrologer_id" class="form-label fw-medium text-dark">Host (Astrologer)</label>
                            <select class="form-control bg-light border-0 select2" id="astrologer_id" name="astrologer_id">
                                <option value="">Select Host</option>
                                @foreach($astrologers as $astrologer)
                                    <option value="{{ $astrologer->id }}">{{ $astrologer->user_name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="specialization_ids" class="form-label fw-medium text-dark">Categories (Specializations)</label>
                            <select class="form-control bg-light border-0 select2" id="specialization_ids" name="specialization_ids[]" multiple>
                                @foreach($specializations as $specialization)
                                    <option value="{{ $specialization->id }}">{{ $specialization->name }}</option>
                                @endforeach
                            </select>
                        </div>
                    </div>

                    <!-- Thumbnail -->
                    <div class="mb-3">
                        <label for="thumbnail" class="form-label fw-medium text-dark">Thumbnail Image (Optional)</label>
                        <input type="file" class="form-control bg-light border-0" id="thumbnail" name="thumbnail" accept="image/*">
                        <small class="text-muted d-block mt-1">Leave empty to auto-generate from video.</small>
                    </div>

                    <!-- Options -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="is_live" class="form-label fw-medium text-dark">Type <span
                                    class="text-danger">*</span></label>
                            <select class="form-control bg-light border-0" id="is_live" name="is_live" required>
                                <option value="0">Video on Demand (VOD)</option>
                                <option value="1">Live Stream</option>
                            </select>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label for="is_premium" class="form-label fw-medium text-dark">Content Type <span
                                    class="text-danger">*</span></label>
                            <select class="form-control bg-light border-0" id="is_premium" name="is_premium" required>
                                <option value="0">Free</option>
                                <option value="1">Premium</option>
                            </select>
                        </div>
                    </div>

                    <!-- Metadata Info -->
                    <div class="alert alert-info border-0" role="alert">
                        <i class="ri-information-line me-2"></i>
                        <strong>Auto-Calculated Fields:</strong> When you upload a video file, the following will be automatically extracted:
                        <ul class="mb-0 mt-2">
                            <li><strong>Duration:</strong> Video length in seconds</li>
                            <li><strong>Resolution:</strong> Video dimensions (e.g., 1920x1080)</li>
                            <li><strong>Format:</strong> Video codec (mp4, webm, etc.)</li>
                            <li><strong>File Size:</strong> Size in bytes</li>
                        </ul>
                    </div>
                </div>
                <div class="modal-footer border-0 pb-4 pe-4">
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary text-white px-4">
                        <i class="ri-add-line me-2"></i>Create Astrovlog
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>