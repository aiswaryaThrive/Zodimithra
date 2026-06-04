@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-7 align-self-center">
                <h4 class="page-title text-truncate text-dark font-weight-medium mb-1">Customers</h4>
                <div class="d-flex align-items-center">
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb m-0 p-0">
                            <li class="breadcrumb-item"><a class="text-muted">Home</a></li>
                            <li class="breadcrumb-item text-muted active" aria-current="page">Library</li>
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Table Card -->
    <div class="container-fluid">
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-body">
                        <div class="header-container d-flex align-items-center justify-content-between mb-4 flex-wrap">
                            <div>
                                <h4 class="card-title me-3">Customers List</h4>
                                <h6 class="card-subtitle me-3">All registered customers are listed here. You can sort, search, and paginate.</h6>
                            </div>
                            <div class="d-flex align-items-center">
                                <a href="{{ route('customer.create')}}" class="btn btn-create">
                                    <i class="fas fa-plus-circle me-2"></i>Create New Customer
                                </a>
                            </div>
                        </div>
                       
        
                        <div class="table-responsive">
                            <table id="contents-table" class="table table-striped table-bordered text-nowrap">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Phone</th>
                                        <th>Joined At</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- DataTable will populate this -->
                                </tbody>
                            </table>
                        </div>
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
    $('#contents-table').DataTable({
        processing: true,
        serverSide: true,
        ajax: "{{ route('customer.index') }}",
        columns: [
            { data: 'id', name: 'customers.id' },
            { data: 'user_name', name: 'users.name' },  
            { data: 'user_phone', name: 'users.phone' },
            { data: 'created_at', name: 'customers.created_at' },
            { data: 'actions', name: 'actions', orderable: false, searchable: false },
        ],

        responsive: true,
        language: {
            emptyTable: "No Customers available"
        }
    });
});
</script>
@endpush