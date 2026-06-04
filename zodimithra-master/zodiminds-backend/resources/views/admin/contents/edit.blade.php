@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm">
                    <div class="card-body">
                        <h4 class="card-title mb-4">Edit Content</h4>
                        <div class="row">
                            
                            <div class="col-md-8 border-end">
                                <div class="d-flex flex-column align-items-center">
                                    @php
                                        $extension = pathinfo($content->file_url, PATHINFO_EXTENSION);
                                    @endphp
                                    @if(in_array(strtolower($extension), ['pdf']))
                                        <!-- PDF Preview -->
                                        <iframe src="{{ asset('storage/' . $content->file_url) }}" 
                                                class="w-full h-[80vh] border-none" 
                                                style="width: 100%; height: 70vh; border: none;" 
                                                frameborder="0"></iframe>

                                    @elseif(in_array(strtolower($extension), ['mp4','webm','ogg']))
                                        <!-- Video Preview -->
                                        <video controls class="w-100 rounded shadow mb-3" style="max-height:800px;">
                                            <source src="{{ asset('storage/' . $content->file_url) }}" type="video/{{ $extension }}">
                                            Your browser does not support the video tag.
                                        </video>

                                    @else
                                        <!-- Other Files -->
                                        <p class="text-muted">Preview not available for this file type.</p>
                                        <a href="{{ asset('storage/' . $content->file_url) }}" 
                                           target="_blank" class="btn btn-info btn-sm">
                                            View File
                                        </a>
                                    @endif

                                    <small class="text-muted mt-2">
                                        {{-- Uploaded on {{ $content->created_at->format('d M, Y') }} --}}
                                    </small>
                                </div>
                            </div>

                            <!-- Right Side: Edit Form -->
                            <div class="col-md-3"> 
                                <form action="{{ route('contents.update', $content->id) }}" method="POST" enctype="multipart/form-data" >


                                  @csrf
                                  @method('PUT')                              
                                    <div class="mb-3">
                                        <label class="form-label">Title</label>
                                        <input type="text" name="title" value="{{ old('title', $content->title) }}" class="form-control" required>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Type</label>
                                        <select name="type" class="form-select">
                                            <option value="blog" {{ $content->type == 'blog' ? 'selected' : '' }}>Blog</option>
                                            <option value="article" {{ $content->type == 'article' ? 'selected' : '' }}>Article</option>
                                            <option value="video" {{ $content->type == 'video' ? 'selected' : '' }}>Video</option>
                                        </select>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Status</label>
                                        <select name="status" class="form-select">
                                            <option value="draft" {{ $content->status == 'draft' ? 'selected' : '' }}>Draft</option>
                                            <option value="published" {{ $content->status == 'published' ? 'selected' : '' }}>Published</option>
                                        </select>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Price</label>
                                        <input type="number" name="price" step="0.01" value="{{ old('price', $content->price) }}" class="form-control">
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Tags</label>
                                        <select class="form-select select2" name="tags[]" multiple>
                                            @foreach($allTags as $tag)
                                                <option value="{{ $tag->id }}" 
                                                    {{ in_array($tag->id, old('tags', $selectedTags)) ? 'selected' : '' }}>
                                                    {{ $tag->name }}
                                                </option>
                                            @endforeach
                                        </select>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Thumbnail</label>
                                    
                                        @if($content->thumbnail)
                                            <div class="mb-2">
                                                <img src="{{ asset('storage/' . $content->thumbnail) }}" alt="Thumbnail" width="150" class="img-thumbnail">
                                            </div>
                                        @endif
                                    
                                        <input type="file" name="thumbnail" class="form-control">
                                    </div>
                                    

                                    <div class="mb-3">
                                        <label class="form-label">Replace File (Optional)</label>
                                        <input type="file" name="file_url" class="form-control">
                                        <small class="text-muted">Upload PDF, Video, or any file to replace.</small>
                                    </div>

                                    <div class="d-flex justify-content-end">
                                        <a href="{{ route('contents.index') }}" class="btn btn-secondary me-2">Cancel</a>
                                        <button type="submit" class="btn btn-success">Update</button>
                                    </div>
                                </form>
                            </div>

                        </div> <!-- row -->
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
<script>
    $(document).ready(function() {
        $('.select2').select2({
            placeholder: "Select tags",
            allowClear: true,
            width: '100%'
        });
    });
</script>
@endpush
