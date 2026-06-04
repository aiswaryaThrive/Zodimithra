@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="container-fluid">
            <!-- Edit Event Form -->
            <div class="card bg-white rounded-10 border-0 shadow-sm">
                <div class="card-body p-4">
                    <h4 class="card-title mb-4">Edit Event</h4>

                    <form action="{{ route('events.update', $event->id) }}" method="POST">
                        @csrf
                        @method('PUT')
                        <div class="mb-3">
                            <label for="title" class="form-label">Title</label>
                            <input type="text" class="form-control" name="title" id="title" value="{{ $event->title }}"
                                required>
                        </div>

                        <div class="mb-3">
                            <label for="date" class="form-label">Date</label>
                            <input type="date" class="form-control" name="date" id="date" value="{{ $event->date }}"
                                required>
                        </div>

                        <div class="mb-4">
                            <label for="user_id" class="form-label">User</label>
                            <select name="user_id" id="user_id" class="form-control form-select" required>
                                @foreach($users as $user)
                                    <option value="{{ $user->id }}" {{ $event->user_id == $user->id ? 'selected' : '' }}>
                                        {{ $user->name }} ({{ $user->email }})
                                    </option>
                                @endforeach
                            </select>
                        </div>

                        <div class="d-flex justify-content-end gap-2">
                            <a href="{{ route('events.index') }}" class="btn btn-light">Cancel</a>
                            <button type="submit" class="btn btn-primary text-white">Update Event</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
@endsection