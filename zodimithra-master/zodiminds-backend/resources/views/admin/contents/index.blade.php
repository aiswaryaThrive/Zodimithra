 @extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center mb-4">
                            <h4 class="card-title">Content Management</h4>
                            <div class="ms-auto">
                                <div class="dropdown sub-dropdown">
                                     <a class="btn btn-success text-white rounded-circle btn-circle font-20"  href="{{route('contents.create')}}" role="button" aria-haspopup="true" aria-expanded="false">+</a>
                                   
                                </div>
                            </div>
                        </div>
                        <div class="table-responsive">
                            <table id="contents-table" class="table no-wrap v-middle mb-0">
                                <thead>
                                    <tr class="border-0">
                                        <th>Content</th>
                                        <th>Type</th>
                                        <th>Author</th>
                                        <th>Tags</th>
                                        <th class="text-center">Status</th>
                                        <th class="text-center">Views</th>
                                        <th>Price</th>
                                        <th class="text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>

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

        ajax: "{{ route('contents.index') }}",
        columnDefs: [
        { width: "20%", targets: 0 } // Content column
    ],


        columns: [
    { data: 'content', name: 'user_id', orderable: false, searchable: true },
    { data: 'type', name: 'type' },
    { data: 'author', name: 'user_id', orderable: false, searchable: false },
    { data: 'tags', name: 'tags', orderable: false, searchable: true },
    { data: 'status', name: 'status', orderable: false, searchable: false },
    { data: 'views', name: 'views' },
    { data: 'price', name: 'price' },
    { data: 'actions', name: 'actions', orderable: false, searchable: false }
],

        responsive: true,
        language: {
            emptyTable: "No contents available"
        }
    }
    );
}

);
</script>
@endpush








