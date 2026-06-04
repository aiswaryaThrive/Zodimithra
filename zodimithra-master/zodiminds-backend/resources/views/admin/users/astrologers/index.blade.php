@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-7 align-self-center">
                    <h4 class="page-title text-truncate text-dark font-weight-medium mb-1">Astrologers</h4>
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
                                    <h4 class="card-title me-3">Astrologers List</h4>
                                    <h6 class="card-subtitle me-3">All astrologers are listed here. You can sort, search,
                                        and paginate.</h6>
                                </div>
                                <div class="d-flex align-items-center">
                                    <a href="{{ route('astrologer.create') }}" class="btn btn-create">
                                        <i class="fas fa-plus-circle me-2"></i>Create New Astrologer
                                    </a>
                                </div>
                            </div>
                            <div class="d-flex align-items-center justify-content-end mb-3 ">
                                <select id="filter-availability"
                                    class="form-select me-2 border-0 custom-shadow custom-radius" style="width:200px;">
                                    <option value=""> Filter by Availability </option>
                                    <option value="Online">Online</option>
                                    <option value="Offline">Offline</option>
                                    <option value="Busy">Busy</option>

                                </select>

                                <select id="filter-verified" class="form-select border-0 custom-shadow custom-radius"
                                    style="width:200px;">
                                    <option value=""> Filter by Verified </option>
                                    <option value="1">Verified</option>
                                    <option value="0">Not Verified</option>
                                </select>
                            </div>
                            <div class="table-responsive">
                                <table id="contents-table" class="table table-striped table-bordered text-nowrap">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Name</th>
                                            <th>Phone</th>
                                            <th>Availability</th>
                                            <th>Verified</th>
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
            let table = $('#contents-table').DataTable({
                processing: true,
                serverSide: true,
                ajax: {
                    url: "{{ route('astrologer.index') }}",
                    data: function(d) {
                        d.availability_status = $('#filter-availability').val();
                        d.verified = $('#filter-verified').val();
                    }
                },
                columns: [{
                        data: 'id',
                        name: 'id'
                    },
                    {
                        data: 'name',
                        name: 'name'
                    },
                    {
                        data: 'phone',
                        name: 'phone'
                    },
                    {
                        data: 'availability_status',
                        name: 'availability_status'
                    },
                    {
                        data: 'verified',
                        name: 'verified'
                    },
                    {
                        data: 'actions',
                        name: 'actions',
                        orderable: false,
                        searchable: false
                    }
                ],
                responsive: true,
                language: {
                    emptyTable: "No astrologers available"
                }
            });

            $('#filter-availability, #filter-verified').change(function() {
                table.draw();
            });
        });
    </script>
@endpush
