@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-7 align-self-center">
                <h4 class="page-title text-truncate text-dark font-weight-medium mb-1">Astrologer Payouts</h4>
                <div class="d-flex align-items-center">
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb m-0 p-0">
                            <li class="breadcrumb-item"><a class="text-muted">Home</a></li>
                            <li class="breadcrumb-item text-muted active" aria-current="page">Payouts</li>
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
                                <h4 class="card-title me-3">Astrologer Payout Report</h4>
                                <h6 class="card-subtitle me-3">View payout transactions including gross, fees, and net amounts.</h6>
                            </div>
                            <div class="d-flex align-items-center">
                            </div>
                        </div>

                        <div class="table-responsive">
                            <table id="payout-table" class="table table-striped table-bordered text-nowrap">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Astrologer</th>
                                        <th>Gross Amount</th>
                                        <th>Platform Fee</th>
                                        <th>Net Amount</th>
                                        <th>Status</th>
                                        <th>Payment Method</th>
                                        <th>Transaction ID</th>
                                        <th>Paid At</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- DataTable will populate this -->
                                </tbody>
                            </table>

<!-- Update Payout Modal -->
<div class="modal fade" id="updatePayoutModal" tabindex="-1" aria-labelledby="updatePayoutModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <form id="updatePayoutForm" enctype="multipart/form-data">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="updatePayoutModalLabel">Update Payout</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <input type="hidden" name="payout_id" id="payout_id">

                    <!-- Payment Method -->
                    <div class="mb-3">
                        <label for="payment_method" class="form-label">Payment Method</label>
                        <select class="form-select" id="payment_method" name="payment_method" required>
                            <option value="bank_transfer">Bank Transfer</option>
                            <option value="upi">UPI</option>
                            <option value="cash_payment">Cash Payment</option>
                        </select>
                    </div>

                    <!-- Transaction ID -->
                    <div class="mb-3" id="transaction_id_div">
                        <label for="transaction_id" class="form-label">Transaction ID</label>
                        <input type="text" class="form-control" id="transaction_id" name="transaction_id" required>
                    </div>

                    <script>
                        $('#payment_method').on('change', function() {
                            if ($(this).val() === 'cash_payment') {
                                $('#transaction_id_div').hide();
                            } else {
                                $('#transaction_id_div').show();
                            }
                        });
                    </script>

                    <!-- Transaction Receipt -->
                    <div class="mb-3">
                        <label for="receipt" class="form-label">Transaction Receipt</label>
                        <input type="file" class="form-control" id="receipt" name="receipt" accept="image/*,.pdf">
                    </div>

                    <!-- Status Change -->
                    <div class="mb-3">
                        <label for="status" class="form-label">Status</label>
                        <select class="form-select" id="status" name="status" required>
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>

                    <!-- Comment / Message -->
                    <div class="mb-3">
                        <label for="comment" class="form-label">Comment / Message</label>
                        <textarea class="form-control" id="comment" name="comment" rows="3"></textarea>
                    </div>

                    <!-- Paid At -->
                    <div class="mb-3">
                        <label for="paid_at" class="form-label">Paid At</label>
                        <input type="datetime-local" class="form-control" id="paid_at" name="paid_at" required>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-success">Submit</button>
                </div>
            </div>
        </form>
    </div>
</div>

  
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
    $('#payout-table').DataTable({
        processing: true,
        serverSide: true,
        ajax: {
            url: "{{ url('/api/payouts') }}",
            type: 'GET',
        },
        columns: [
            { data: 'DT_RowIndex', name: 'DT_RowIndex', orderable: false, searchable: false },
            { data: 'astrologer', name: 'astrologer' },
            { data: 'gross_amount', name: 'gross_amount' },
            { data: 'platform_fee', name: 'platform_fee' },
            { data: 'net_amount', name: 'net_amount' },
            { data: 'status', name: 'status', orderable: false, searchable: false },
            { data: 'payment_method', name: 'payment_method' },
            { data: 'transaction_id', name: 'transaction_id' },
            { data: 'paid_at', name: 'paid_at' },
            { data: 'actions', name: 'actions', orderable: false, searchable: false } 
        ],
        responsive: true,
        language: {
            emptyTable: "No payouts available"
        }
    });
});

$(document).on('click', '.update-payout', function() {
    let payoutId = $(this).data('id');
    $('#payout_id').val(payoutId);
    $('#updatePayoutModal').modal('show');
});


$('#updatePayoutForm').submit(function(e) {
    e.preventDefault();

    let formData = new FormData(this);

    $.ajax({
        url: "{{ route('payouts.update') }}", 
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        headers: {
            'X-CSRF-TOKEN': "{{ csrf_token() }}"
        },
        success: function(response) {
            $('#updatePayoutModal').modal('hide');
            $('#payout-table').DataTable().ajax.reload(null, false);
            alert(response.message);
        },
        error: function(xhr) {
            let err = xhr.responseJSON?.message || 'Something went wrong!';
            alert(err);
        }
    });
});


</script>
@endpush
