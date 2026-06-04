@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <!-- Header Section -->
                    <div class="card shadow-lg border-0 mb-4">
                        <div class="card-body p-4">
                            <div class="d-flex align-items-center justify-content-between">
                                <div>
                                    <h2 class="mb-1 fw-bold text-primary">User Subscriptions</h2>
                                    <p class="text-muted mb-0">Manage and view all user subscription details</p>
                                </div>
                                <div class="d-flex gap-2">
                                </div>
                            </div>

                            <!-- Stats Cards -->
                            <div class="row mt-4 g-3">
                                <div class="col-md-3">
                                    <div class="card bg-light-primary border-0 shadow-sm">
                                        <div class="card-body py-3">
                                            <div class="d-flex align-items-center">
                                                <div
                                                    class="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                                                    <i data-feather="users" class="text-white" width="18"></i>
                                                </div>
                                                <div>
                                                    <h5 class="mb-0 fw-bold">{{ count($subscriptiondetails) }}</h5>
                                                    <small class="text-muted">Total Subscriptions</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="card bg-light-success border-0 shadow-sm">
                                        <div class="card-body py-3">
                                            <div class="d-flex align-items-center">
                                                <div
                                                    class="avatar-sm bg-success rounded-circle d-flex align-items-center justify-content-center me-3">
                                                    <i data-feather="check-circle" class="text-white" width="18"></i>
                                                </div>
                                                <div>
                                                    <h5 class="mb-0 fw-bold">
                                                        {{ collect($subscriptiondetails)->where('status', 'active')->count() }}
                                                    </h5>
                                                    <small class="text-muted">Active</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="card bg-light-secondary border-0 shadow-sm">
                                        <div class="card-body py-3">
                                            <div class="d-flex align-items-center">
                                                <div
                                                    class="avatar-sm bg-secondary rounded-circle d-flex align-items-center justify-content-center me-3">
                                                    <i data-feather="clock" class="text-white" width="18"></i>
                                                </div>
                                                <div>
                                                    <h5 class="mb-0 fw-bold">
                                                        {{ collect($subscriptiondetails)->where('status', 'expired')->count() }}
                                                    </h5>
                                                    <small class="text-muted">Expired</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="card bg-light-warning border-0 shadow-sm">
                                        <div class="card-body py-3">
                                            <div class="d-flex align-items-center">
                                                <div
                                                    class="avatar-sm bg-warning rounded-circle d-flex align-items-center justify-content-center me-3">
                                                    <i data-feather="alert-circle" class="text-white" width="18"></i>
                                                </div>
                                                <div>
                                                    <h5 class="mb-0 fw-bold">
                                                        {{ collect($subscriptiondetails)->where('status', 'pending')->count() }}
                                                    </h5>
                                                    <small class="text-muted">Pending</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <!-- Subscriptions Table -->
                    <div class="card shadow-sm border-0">
                        <div class="card-body p-4">




                            <div class="table-responsive">
                                <table id="subscriptionsTable" class="table table-hover align-middle">
                                    <thead class="table-light">
                                        <tr>
                                            <th class="ps-4">User</th>
                                            <th>Plan</th>
                                            <th>Start Date</th>
                                            <th>End Date</th>
                                            <th>Status</th>
                                            <th>Payment ID</th>
                                            <th class="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody></tbody>
                                </table>
                            </div>

                            <!-- Pagination (if needed) -->

                        </div>
                    </div>


                </div>
            </div>
        </div>
    </div>

    <link rel="stylesheet" href="https://cdn.datatables.net/1.13.6/css/jquery.dataTables.min.css">
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>

    <script>
        $(document).ready(function() {
            $('#subscriptionsTable').DataTable({
                processing: true,
                serverSide: true,
                ajax: "{{ route('subscriptions.index') }}",
                columns: [{
                        data: 'user',
                        name: 'user',
                        orderable: false,
                        searchable: true
                    },
                    {
                        data: 'plan',
                        name: 'plan'
                    },
                    {
                        data: 'start_date',
                        name: 'start_date'
                    },
                    {
                        data: 'end_date',
                        name: 'end_date'
                    },
                    {
                        data: 'status',
                        name: 'status',
                        orderable: false,
                        searchable: false
                    },
                    {
                        data: 'payment_id',
                        name: 'payment_id'
                    },
                    {
                        data: 'actions',
                        name: 'actions',
                        orderable: false,
                        searchable: false
                    }
                ],
                drawCallback: function() {
                    if (typeof feather !== 'undefined') {
                        feather.replace();
                    }
                },
                pageLength: 10,
                lengthChange: false,
                language: {
                    search: "Search subscriptions:",
                    paginate: {
                        previous: "<",
                        next: ">"
                    }
                }
            });
        });
    </script>


    <style>
        .card {
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }

        .card:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
        }

        .subscription-row:hover {
            background-color: #f8f9fa;
            transform: translateX(4px);
            transition: all 0.2s ease;
        }

        .avatar-sm {
            width: 40px;
            height: 40px;
        }

        .table th {
            border-top: none;
            font-weight: 600;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #6c757d;
            padding: 1rem 0.75rem;
        }

        .table td {
            vertical-align: middle;
            padding: 1rem 0.75rem;
        }

        .bg-light-primary {
            background-color: rgba(78, 115, 223, 0.1) !important;
        }

        .bg-light-success {
            background-color: rgba(28, 200, 138, 0.1) !important;
        }

        .bg-light-secondary {
            background-color: rgba(108, 117, 125, 0.1) !important;
        }

        .bg-light-warning {
            background-color: rgba(255, 193, 7, 0.1) !important;
        }

        .progress {
            border-radius: 10px;
        }

        .btn {
            font-weight: 500;
            transition: all 0.2s ease;
        }

        .btn:hover {
            transform: translateY(-1px);
        }

        .page-link {
            border: none;
            margin: 0 2px;
        }

        .page-item.active .page-link {
            background-color: #4e73df;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    </style>

    <script>
        // Initialize Feather Icons
        document.addEventListener('DOMContentLoaded', function() {
            if (typeof feather !== 'undefined') {
                feather.replace();
            }

            // Add functionality to filter buttons
            const filterButtons = document.querySelectorAll('.btn-outline-secondary');
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Filter functionality would go here
                    alert('Filter functionality would be implemented here');
                });
            });
        });
    </script>
@endsection
