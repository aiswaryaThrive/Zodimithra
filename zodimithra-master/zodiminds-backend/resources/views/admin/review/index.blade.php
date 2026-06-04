@extends('layouts.app')

@section('content')
<div class="page-wrapper">
    <div class="page-breadcrumb">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm">
                    <div class="card-body">
                        <div class="d-flex align-items-center mb-4 justify-content-between">
                            <h4 class="card-title">Customer Reviews</h4>
                        </div>

                        <!-- Filters -->
                        <div class="card shadow-sm mb-4">
                            <div class="card-body">
                                <div class="row g-3 align-items-end">
                                    <div class="col-md-4">
                                        <label class="form-label">Astrologer</label>
                                        <select id="filterAstrologer" class="form-select">
                                            <option value="">All</option>
                                            @foreach($astrologers as $astrologer)
                                                <option value="{{ $astrologer->id }}">
                                                    {{ $astrologer->user->name }}
                                                </option>
                                            @endforeach
                                        </select>
                                    </div>

                                    <div class="col-md-4">
                                        <label class="form-label">Rating</label>
                                        <select id="filterRating" class="form-select">
                                            <option value="">All</option>
                                            <option value="5">★★★★★</option>
                                            <option value="4">★★★★☆ & above</option>
                                            <option value="3">★★★☆☆ & above</option>
                                            <option value="2">★★☆☆☆ & above</option>
                                            <option value="1">★☆☆☆☆ & above</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div id="reviews-container">
                            @include('admin.review.partial.list', ['reviews' => $reviews])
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
document.addEventListener('DOMContentLoaded', function () {
    // "Read More" toggle
    function initReadMore() {
        document.querySelectorAll('.read-more').forEach(function(link) {
            link.addEventListener('click', function() {
                const p = this.parentElement;
                p.textContent = p.getAttribute('data-full'); 
            });
        });
    }
    initReadMore();

    // AJAX filtering
    const filterAstrologer = document.getElementById('filterAstrologer');
    const filterRating = document.getElementById('filterRating');
    const reviewsContainer = document.getElementById('reviews-container');

    function fetchReviews() {
        let astrologerId = filterAstrologer.value;
        let rating = filterRating.value;

        fetch(`{{ route('reviews.index') }}?astrologer_id=${astrologerId}&rating=${rating}`, {
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
        })
        .then(res => res.text())
        .then(html => {
            reviewsContainer.innerHTML = html;
            feather.replace(); // re-init feather icons
            initReadMore(); // re-bind read-more after refresh
        });
    }

    filterAstrologer.addEventListener('change', fetchReviews);
    filterRating.addEventListener('change', fetchReviews);
});
</script>
@endpush

@push('styles')
<style>
.card.h-100 {
    height: 300px; 
}
.review-text {
    overflow: hidden;
}
</style>
@endpush
