@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row align-items-center">
            <div class="col-6">
                <h4 class="page-title">Vastu Rules</h4>
            </div>
            <div class="col-6 text-end">
                <a href="{{ route('admin.vastu-rules.create') }}" class="btn btn-primary btn-sm px-4">
                    <i data-feather="plus" width="16"></i> Add Rule
                </a>
            </div>
        </div>
    </div>
    
    <div class="container-fluid pt-3">
        @if(session('success'))
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                {{ session('success') }}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        @endif

        <div class="card shadow-sm">
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-hover align-middle">
                        <thead class="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Room Type</th>
                                <th>Direction</th>
                                <th>Degree Range</th>
                                <th>Type</th>
                                <th class="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @forelse($rules as $rule)
                                <tr>
                                    <td>{{ $rule->id }}</td>
                                    <td><span class="fw-semibold">{{ $rule->room_type }}</span></td>
                                    <td>{{ $rule->direction }}</td>
                                    <td>{{ $rule->min_degree }}&deg; - {{ $rule->max_degree }}&deg;</td>
                                    <td>
                                        <span class="badge @if($rule->type == 'auspicious') bg-success @elseif($rule->type == 'neutral') bg-warning @else bg-danger @endif">
                                            {{ ucfirst($rule->type) }}
                                        </span>
                                    </td>
                                    <td class="text-end">
                                        <div class="btn-group">
                                            <a href="{{ route('admin.vastu-rules.edit', $rule->id) }}" class="btn btn-sm btn-outline-primary">
                                                <i data-feather="edit" width="16"></i>
                                            </a>
                                            <form action="{{ route('admin.vastu-rules.destroy', $rule->id) }}" method="POST" class="d-inline">
                                                @csrf @method('DELETE')
                                                <button type="submit" class="btn btn-sm btn-outline-danger" onclick="return confirm('Are you sure?')">
                                                    <i data-feather="trash-2" width="16"></i>
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="6" class="text-center py-4 text-muted">No rules found.</td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
                <div class="mt-3">
                    {{ $rules->links() }}
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
