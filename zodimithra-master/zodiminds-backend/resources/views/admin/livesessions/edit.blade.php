@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm">
                    <div class="card-body">
                        <h4 class="card-title mb-4">Edit Live Session</h4>

                        <div class="row">
                            <!-- LEFT: Preview -->
                            <div class="col-md-8 border-end">
                                <div class="d-flex flex-column align-items-center">

                                    @if($session->thumbnail)
                                        <img
                                            src="{{ asset('storage/' . $session->thumbnail) }}"
                                            class="img-fluid rounded shadow mb-3"
                                            style="max-height:400px;"
                                            alt="Session Thumbnail"
                                        >
                                    @else
                                        <div class="text-muted py-5">
                                            <i class="ri-image-line" style="font-size:64px;"></i>
                                            <p class="mt-2">No thumbnail uploaded</p>
                                        </div>
                                    @endif

                                    <div class="text-center">
                                        <h5 class="fw-semibold">{{ $session->title }}</h5>
                                        <p class="text-muted mb-1">
                                            {{ \Carbon\Carbon::parse($session->scheduled_at)->format('d M Y, h:i A') }}
                                        </p>

                                        <span class="badge bg-info text-uppercase">
                                            {{ $session->type }}
                                        </span>

                                        <span class="badge {{ $session->is_paid ? 'bg-success' : 'bg-secondary' }} ms-2">
                                            {{ $session->is_paid ? 'Paid' : 'Free' }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- RIGHT: Edit Form -->
                            <div class="col-md-4">
                                <form
                                    action="{{ route('livesessions.update', $session->id) }}"
                                    method="POST"
                                    enctype="multipart/form-data"
                                >
                                    @csrf
                                    @method('PUT')

                                    <div class="mb-3">
                                        <label class="form-label">Title</label>
                                        <input
                                            type="text"
                                            name="title"
                                            class="form-control"
                                            value="{{ old('title', $session->title) }}"
                                            required
                                        >
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Type</label>
                                        <select name="type" class="form-select" required>
                                            @foreach(['yoga','zumba','wellness','webinar'] as $type)
                                                <option value="{{ $type }}"
                                                    {{ $session->type === $type ? 'selected' : '' }}>
                                                    {{ ucfirst($type) }}
                                                </option>
                                            @endforeach
                                        </select>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Scheduled At</label>
                                        <input
                                            type="datetime-local"
                                            name="scheduled_at"
                                            class="form-control"
                                            value="{{ \Carbon\Carbon::parse($session->scheduled_at)->format('Y-m-d\TH:i') }}"
                                            required
                                        >
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Duration (minutes)</label>
                                        <input
                                            type="number"
                                            name="duration"
                                            class="form-control"
                                            value="{{ old('duration', $session->duration) }}"
                                        >
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Price</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            name="price"
                                            class="form-control"
                                            value="{{ old('price', $session->price) }}"
                                        >
                                    </div>

                                    <div class="mb-3 form-check">
                                        <input
                                            type="checkbox"
                                            name="is_paid"
                                            class="form-check-input"
                                            {{ $session->is_paid ? 'checked' : '' }}
                                        >
                                        <label class="form-check-label">Paid Session</label>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Description</label>
                                        <textarea
                                            name="description"
                                            rows="4"
                                            class="form-control"
                                        >{{ old('description', $session->description) }}</textarea>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label">Replace Thumbnail</label>
                                        <input type="file" name="thumbnail" class="form-control">
                                    </div>

                                    <div class="d-flex justify-content-end">
                                        <a href="{{ route('livesessions.index') }}"
                                           class="btn btn-secondary me-2">
                                            Cancel
                                        </a>
                                        <button type="submit" class="btn btn-success">
                                            Update
                                        </button>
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
