@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="container-fluid">
            <!-- Create Event Form -->
            <div class="card bg-white rounded-10 border-0 shadow-sm">
                <div class="card-body p-4">
                    <h4 class="card-title mb-4">Add New Event</h4>

                    <form action="{{ route('events.store') }}" method="POST">
                        @csrf
                        <div class="mb-3">
                            <label for="title" class="form-label">Title</label>
                            <input type="text" class="form-control" name="title" id="title" required
                                placeholder="Enter event title">
                        </div>

                        <div class="mb-3">
                            <label for="date" class="form-label">Date</label>
                            <input type="date" class="form-control" name="date" id="date" required>
                        </div>

                        <div class="mb-4">
                            <label for="user_id" class="form-label">User</label>
                            <select name="user_id" id="user_id" class="form-control form-select" required>
                                <option value="" disabled selected>Select User</option>
                                @foreach($users as $user)
                                    <option value="{{ $user->id }}">{{ $user->name }} ({{ $user->email }})</option>
                                @endforeach
                            </select>
                        </div>

                        <div class="d-flex justify-content-end gap-2">
                            <a href="{{ route('events.index') }}" class="btn btn-light">Cancel</a>
                            <button type="submit" class="btn btn-primary text-white">Save Event</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
@endsection