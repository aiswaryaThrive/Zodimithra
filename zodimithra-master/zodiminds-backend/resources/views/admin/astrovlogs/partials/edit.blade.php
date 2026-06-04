<div class="modal fade" id="editAstrovlogModal" tabindex="-1" aria-labelledby="editAstrovlogModalLabel"
    aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content border-0 shadow">
            <div class="modal-header bg-light border-0">
                <h5 class="modal-title fw-bold" id="editAstrovlogModalLabel">Edit Astrovlog</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form id="editAstrovlogForm" method="POST" enctype="multipart/form-data">
                @csrf
                @method('PUT')
                <div class="modal-body p-4">
                    <!-- Basic Information -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editAstrovlogTitle" class="form-label fw-medium text-dark">Title <span
                                    class="text-danger">*</span></label>
                            <input type="text" class="form-control bg-light border-0" id="editAstrovlogTitle" name="title"
                                required>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label for="editAstrovlogPublishDate" class="form-label fw-medium text-dark">Publish Date</label>
                            <input type="date" class="form-control bg-light border-0" id="editAstrovlogPublishDate"
                                name="publish_date">
                        </div>
                    </div>

                    <!-- Host & Categories -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editAstrologerId" class="form-label fw-medium text-dark">Host (Astrologer)</label>
                            <select class="form-control bg-light border-0 select2" id="editAstrologerId" name="astrologer_id">
                                <option value="">Select Host</option>
                                @foreach($astrologers as $astrologer)
                                    <option value="{{ $astrologer->id }}">{{ $astrologer->user_name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="editSpecializationIds" class="form-label fw-medium text-dark">Categories (Specializations)</label>
                            <select class="form-control bg-light border-0 select2" id="editSpecializationIds" name="specialization_ids[]" multiple>
                                @foreach($specializations as $specialization)
                                    <option value="{{ $specialization->id }}">{{ $specialization->name }}</option>
                                @endforeach
                            </select>
                        </div>
                    </div>

                    <!-- Description -->
                    <div class="mb-3">
                        <label for="editAstrovlogDescription" class="form-label fw-medium text-dark">Description</label>
                        <textarea class="form-control bg-light border-0" id="editAstrovlogDescription"
                            name="description" rows="3"></textarea>
                    </div>

                    <!-- Video Upload Options -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editAstrovlogVideo" class="form-label fw-medium text-dark">Upload New Video File (Optional)</label>
                            <input type="file" class="form-control bg-light border-0" id="editAstrovlogVideo" name="video"
                                accept=".mp4,.webm,.avi,.mov,.mkv">
                            <small class="text-muted">Max 512MB (MP4, WebM, AVI, MOV, MKV). Videos over 10MB will be automatically compressed to under 10MB.<br>
                            Uploading a new video will re-calculate duration, resolution & format.</small>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label for="editAstrovlogVideoUrl" class="form-label fw-medium text-dark">OR External Video URL</label>
                            <input type="url" class="form-control bg-light border-0" id="editAstrovlogVideoUrl"
                                name="video_url" placeholder="e.g. https://youtube.com/...">
                            <small class="text-muted">External video URL</small>
                        </div>
                    </div>

                    <!-- Metadata Display -->
                    <div id="metadataSection" style="display: none;">
                        <div class="row mt-3 mb-3">
                            <div class="col-md-3">
                                <small class="text-muted d-block">Duration</small>
                                <strong id="displayDuration">—</strong>
                            </div>
                            <div class="col-md-3">
                                <small class="text-muted d-block">Resolution</small>
                                <strong id="displayResolution">—</strong>
                            </div>
                            <div class="col-md-3">
                                <small class="text-muted d-block">Format</small>
                                <strong id="displayFormat">—</strong>
                            </div>
                            <div class="col-md-3">
                                <small class="text-muted d-block">File Size</small>
                                <strong id="displayFileSize">—</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Thumbnail -->
                    <div class="mb-3">
                        <label for="editAstrovlogThumbnail" class="form-label fw-medium text-dark">Thumbnail Image (Optional)</label>
                        <div id="currentImagePreview" class="mb-2" style="display: none;">
                            <img id="currentImageTag" src="" alt="Current Thumbnail" class="rounded"
                                style="width: 80px; height: 80px; object-fit: cover;">
                            <small class="text-muted ms-2">Current thumbnail</small>
                        </div>
                        <input type="file" class="form-control bg-light border-0" id="editAstrovlogThumbnail"
                            name="thumbnail" accept="image/*">
                        <small class="text-muted">Max 2MB (JPG, PNG, WebP)</small>
                    </div>

                    <!-- Options -->
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="editAstrovlogIsLive" class="form-label fw-medium text-dark">Type <span
                                    class="text-danger">*</span></label>
                            <select class="form-control bg-light border-0" id="editAstrovlogIsLive" name="is_live" required>
                                <option value="0">Video on Demand (VOD)</option>
                                <option value="1">Live Stream</option>
                            </select>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label for="editAstrovlogIsPremium" class="form-label fw-medium text-dark">Content Type <span
                                    class="text-danger">*</span></label>
                            <select class="form-control bg-light border-0" id="editAstrovlogIsPremium" name="is_premium"
                                required>
                                <option value="0">Free</option>
                                <option value="1">Premium</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer border-0 pb-4 pe-4">
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary text-white px-4">
                        <i class="ri-save-line me-2"></i>Save Changes
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>