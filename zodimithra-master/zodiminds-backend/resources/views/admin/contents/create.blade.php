@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm rounded-lg">
                    <div class="card-body">
                        <div class="d-flex align-items-center mb-4">
                            <h4 class="card-title">Create New Content</h4>
                            <div class="ms-auto">
                                <a class="btn btn-secondary  rounded-circle btn-circle font-20"  href="{{ route('contents.index') }}" role="button" aria-haspopup="true" aria-expanded="false"> <i data-feather="arrow-left" class="feather-icon"></i></a>
                            </div>
                        </div>

                        <form action="{{ route('contents.store') }}" method="POST" enctype="multipart/form-data">
                            @csrf

                            <div class="row">
                                <!-- Title -->
                                <div class="col-md-6 mb-3">
                                    <label for="title" class="form-label">Title</label>
                                    <input type="text" class="form-control" id="title" name="title" required>
                                </div>

                                <!-- Type -->
                                <div class="col-md-6 mb-3">
                                    <label for="type" class="form-label">Type</label>
                                    <select class="form-select" name="type" id="type" required>
                                        <option value="">Select Type</option>
                                        <option value="blog">Blog</option>
                                        <option value="article">Article</option>
                                        <option value="video">Video</option>
                                    </select>
                                </div>

                                <!-- Author -->
                                <div class="col-md-6 mb-3">
                                    <label for="user_id" class="form-label">Author</label>
                                    <select class="form-select" name="user_id" id="user_id" required>
                                        <option value="">Select Author</option>
                                        @foreach($users as $user)
                                            <option value="{{ $user->id }}">{{ $user->name }} ({{ $user->email }})</option>
                                        @endforeach
                                    </select>
                                </div>

                                <!-- Tags -->
                                <div class="col-md-6 mb-3">
                                    <label for="tags" class="form-label">Tags</label>
                                    <select class="form-select" name="tags[]" id="tags" multiple>
                                        @foreach($tags as $tag)
                                            <option value="{{ $tag->id }}">{{ $tag->name }}</option>
                                        @endforeach
                                    </select>
                                </div>

                                <!-- Description -->
                                <div class="col-12 mb-3">
                                    <label for="description" class="form-label">Description</label>
                                    <textarea class="form-control" id="description" name="description" rows="5" required></textarea>
                                </div>

                                <!-- Thumbnail -->
                                <div class="col-md-6 mb-3">
                                    <label for="thumbnail" class="form-label">Thumbnail</label>
                                    <input type="file" class="form-control" name="thumbnail" id="thumbnail" accept="image/*">
                                </div>

                                <!-- File / Video URL -->
                                <div class="col-md-6 mb-3">
                                    <label for="file_url" class="form-label">File / Video URL</label>
                                    <input type="file" class="form-control" name="file_url" id="file_url" accept=".pdf,.doc,.docx,.mp4,.mov,.avi,.wmw,.mpg,.webm,.ogg,.webm,.m4v,.flv,.mkv,.mpg,.avi,.wmw,.mp4,.mov,.m4a,.m4v,.flv,.mkv,.mpg,.avi,.wmw">
                                </div>

                                <!-- Paid / Price -->
                                <div class="col-md-6 mb-3">
                                    <label class="form-label">Paid Content</label>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" name="is_paid" id="is_paid" value="1">
                                        <label class="form-check-label" for="is_paid">Yes</label>
                                    </div>
                                </div>

                                <div class="col-md-6 mb-3">
                                    <label for="price" class="form-label">Price ($)</label>
                                    <input type="number" step="0.01" class="form-control" name="price" id="price" value="0">
                                </div>

                                <!-- Status -->
                                <div class="col-md-6 mb-3">
                                    <label class="form-label">Status</label>
                                    <select class="form-select" name="status" id="status" required>
                                        <option value="draft">Draft</option>
                                        <option value="published">Published</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" class="btn btn-success mt-3">Create Content</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

@endsection
@push('scripts')
<script>
    $(document).ready(function() {
        $('#tags').select2({
            placeholder: "Select Tags",
            allowClear: true
        });
    });
</script>
@endpush
