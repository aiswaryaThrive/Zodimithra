<div class="modal fade" id="editMantraModal" tabindex="-1" aria-labelledby="editMantraModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
            <div class="modal-header bg-light border-0">
                <h5 class="modal-title fw-bold" id="editMantraModalLabel">
                    Edit Mantra — <span id="editMantraModalDayLabel"></span>
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form id="editMantraForm" method="POST" enctype="multipart/form-data">
                @csrf
                @method('PUT')
                <input type="hidden" id="editMantraDayOfWeek" name="day_of_week">
                <div class="modal-body p-4">
                    <div class="mb-3">
                        <label for="editMantraTitle" class="form-label fw-medium text-dark">Title <span class="text-danger">*</span></label>
                        <input type="text" class="form-control bg-light border-0" id="editMantraTitle" name="title" required>
                    </div>

                    <div class="mb-3">
                        <label for="editMantraThumbnail" class="form-label fw-medium text-dark">Thumbnail</label>
                        <div id="currentThumbnailContainer" class="mb-2 d-none">
                            <img id="currentThumbnailPreview" src="" alt="Thumbnail" class="rounded" style="width: 100px; height: 100px; object-fit: cover;">
                        </div>
                        <input type="file" class="form-control bg-light border-0" id="editMantraThumbnail" name="thumbnail" accept="image/*">
                        <small class="text-muted">Accepted: jpeg, png, jpg, webp (max 2MB). Leave empty to keep current.</small>
                    </div>

                    <div class="mb-3">
                        <label for="editMantraAudioFile" class="form-label fw-medium text-dark">New Audio File</label>
                        <input type="file" class="form-control bg-light border-0" id="editMantraAudioFile" name="audio_file" accept="audio/*">
                        <small class="text-muted d-block mt-1">Leave empty to keep the current audio</small>
                        <small class="text-muted d-block mt-1">
                            Current: <a href="#" id="currentAudioLink" target="_blank" class="text-primary text-decoration-none">Listen</a>
                        </small>
                    </div>

                    <div class="mb-3">
                        <label for="editMantraDuration" class="form-label fw-medium text-dark">Duration (seconds)</label>
                        <input type="text" class="form-control bg-light border-0" id="editMantraDuration" name="duration" readonly>
                        <small class="text-muted">Auto-extracted from audio file on upload</small>
                    </div>

                    <div class="mb-3">
                        <label for="editMantraDescription" class="form-label fw-medium text-dark">Description</label>
                        <textarea class="form-control bg-light border-0" id="editMantraDescription" name="description" rows="3"></textarea>
                    </div>

                    <div class="mb-3">
                        <label for="editMantraTranscript" class="form-label fw-medium text-dark">Transcript</label>
                        <textarea class="form-control bg-light border-0" id="editMantraTranscript" name="transcript" rows="4"></textarea>
                    </div>
                </div>
                <div class="modal-footer border-0 pb-4 pe-4">
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary text-white px-4">Update Mantra</button>
                </div>
            </form>
        </div>
    </div>
</div>
