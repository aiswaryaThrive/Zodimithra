<div class="modal fade" id="createMantraModal" tabindex="-1" aria-labelledby="createMantraModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
            <div class="modal-header bg-light border-0">
                <h5 class="modal-title fw-bold" id="createMantraModalLabel">
                    Upload Mantra — <span id="createMantraModalDayLabel"></span>
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form action="{{ route('daily-mantras.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <input type="hidden" id="createMantraDayOfWeek" name="day_of_week">
                <div class="modal-body p-4">
                    <div class="mb-3">
                        <label for="createMantraTitle" class="form-label fw-medium text-dark">Title <span class="text-danger">*</span></label>
                        <input type="text" class="form-control bg-light border-0" id="createMantraTitle" name="title" required placeholder="e.g. Morning Peace">
                    </div>

                    <div class="mb-3">
                        <label for="createMantraThumbnail" class="form-label fw-medium text-dark">Thumbnail</label>
                        <input type="file" class="form-control bg-light border-0" id="createMantraThumbnail" name="thumbnail" accept="image/*">
                        <small class="text-muted">Accepted: jpeg, png, jpg, webp (max 2MB)</small>
                    </div>

                    <div class="mb-3">
                        <label for="createMantraAudioFile" class="form-label fw-medium text-dark">Audio File <span class="text-danger">*</span></label>
                        <input type="file" class="form-control bg-light border-0" id="createMantraAudioFile" name="audio_file" accept="audio/*" required>
                        <small class="text-muted">Accepted: mp3, wav, ogg, mp4, m4a, aac (max 20MB)</small>
                    </div>

                    <div class="mb-3">
                        <label for="createMantraDescription" class="form-label fw-medium text-dark">Description</label>
                        <textarea class="form-control bg-light border-0" id="createMantraDescription" name="description" rows="3" placeholder="Enter description here..."></textarea>
                    </div>

                    <div class="mb-3">
                        <label for="createMantraTranscript" class="form-label fw-medium text-dark">Transcript</label>
                        <textarea class="form-control bg-light border-0" id="createMantraTranscript" name="transcript" rows="4" placeholder="Enter transcript here..."></textarea>
                    </div>
                </div>
                <div class="modal-footer border-0 pb-4 pe-4">
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary text-white px-4">Upload Mantra</button>
                </div>
            </form>
        </div>
    </div>
</div>
