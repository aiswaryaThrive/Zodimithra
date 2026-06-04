@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row align-items-center">
            <div class="col-6">
                <h4 class="page-title">Edit Vastu Rule</h4>
            </div>
            <div class="col-6 text-end">
                <a href="{{ route('admin.vastu-rules.index') }}" class="btn btn-secondary btn-sm px-4">
                    Back to List
                </a>
            </div>
        </div>
    </div>
    
    <div class="container-fluid pt-3">
        @if ($errors->any())
            <div class="alert alert-danger">
                <ul class="mb-0">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <div class="card shadow-sm">
            <div class="card-body">
                <form action="{{ route('admin.vastu-rules.update', $vastuRule->id) }}" method="POST">
                    @csrf
                    @method('PUT')
                    
                    <div class="row mb-3">
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">Room Type</label>
                            <input type="text" name="room_type" class="form-control" value="{{ old('room_type', $vastuRule->room_type) }}" required>
                        </div>
                        
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">Direction</label>
                            <select name="direction" class="form-select" required>
                                <option value="N" {{ old('direction', $vastuRule->direction) == 'N' ? 'selected' : '' }}>North (N)</option>
                                <option value="NE" {{ old('direction', $vastuRule->direction) == 'NE' ? 'selected' : '' }}>North-East (NE)</option>
                                <option value="E" {{ old('direction', $vastuRule->direction) == 'E' ? 'selected' : '' }}>East (E)</option>
                                <option value="SE" {{ old('direction', $vastuRule->direction) == 'SE' ? 'selected' : '' }}>South-East (SE)</option>
                                <option value="S" {{ old('direction', $vastuRule->direction) == 'S' ? 'selected' : '' }}>South (S)</option>
                                <option value="SW" {{ old('direction', $vastuRule->direction) == 'SW' ? 'selected' : '' }}>South-West (SW)</option>
                                <option value="W" {{ old('direction', $vastuRule->direction) == 'W' ? 'selected' : '' }}>West (W)</option>
                                <option value="NW" {{ old('direction', $vastuRule->direction) == 'NW' ? 'selected' : '' }}>North-West (NW)</option>
                            </select>
                        </div>
                        
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">Min Degree</label>
                            <input type="number" step="0.1" name="min_degree" class="form-control" value="{{ old('min_degree', $vastuRule->min_degree) }}" required>
                        </div>
                        
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">Max Degree</label>
                            <input type="number" step="0.1" name="max_degree" class="form-control" value="{{ old('max_degree', $vastuRule->max_degree) }}" required>
                        </div>
                        
                        <div class="col-md-6 mb-3">
                            <label class="form-label fw-semibold">Type</label>
                            <select name="type" class="form-select" required>
                                <option value="auspicious" {{ old('type', $vastuRule->type) == 'auspicious' ? 'selected' : '' }}>Auspicious</option>
                                <option value="neutral" {{ old('type', $vastuRule->type) == 'neutral' ? 'selected' : '' }}>Neutral</option>
                                <option value="avoid" {{ old('type', $vastuRule->type) == 'avoid' ? 'selected' : '' }}>Avoid</option>
                            </select>
                        </div>

                        <div class="col-md-12 mb-3">
                            <label class="form-label fw-semibold">Message (Optional)</label>
                            <textarea name="message" class="form-control" rows="2">{{ old('message', $vastuRule->message) }}</textarea>
                        </div>

                        <div class="col-md-12 mb-3">
                            <label class="form-label fw-semibold">Vastu Tip (Optional)</label>
                            <textarea name="tip" class="form-control" rows="3">{{ old('tip', $vastuRule->tip) }}</textarea>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary px-4">Update Rule</button>
                </form>
            </div>
        </div>
    </div>
</div>
@endsection
