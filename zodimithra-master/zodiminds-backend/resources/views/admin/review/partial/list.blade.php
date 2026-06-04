<div class="row g-4">
    @forelse($reviews as $review)
        <div class="col-md-6">
            <div class="card shadow-sm border-0 h-100">
                <div class="card-body d-flex flex-column">
                    <!-- Astrologer Info -->
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h5 class="mb-0 text-primary">{{ $review->astrologer->user->name }}</h5>
                        <div>
                            @php
                                $fullStars = floor($review->rating);
                                $halfStar = ($review->rating - $fullStars) >= 0.5 ? 1 : 0;
                                $emptyStars = 5 - $fullStars - $halfStar;
                            @endphp

                            @for($i = 0; $i < $fullStars; $i++)
                                <span class="text-warning"><i data-feather="star"></i></span>
                            @endfor

                            @if($halfStar)
                                <span class="text-warning"><i data-feather="star-half"></i></span>
                            @endif

                            @for($i = 0; $i < $emptyStars; $i++)
                                <span class="text-muted"><i data-feather="star"></i></span>
                            @endfor
                        </div>
                    </div>

                    <!-- Review Text -->
                    @php
                        $limit = 150;
                        $shortReview = Str::limit($review->review, $limit, '...');
                    @endphp
                    <p class="text-secondary mb-3 review-text" data-full="{{ $review->review }}">
                        {{ $shortReview }}
                        @if(strlen($review->review) > $limit)
                            <a href="javascript:void(0)" class="read-more text-primary">Read more</a>
                        @endif
                    </p>

                    <!-- Customer Info -->
                    <div class="d-flex align-items-center mt-auto">
                        <div class="me-3">
                            @if($review->customer->image)
                                <img src="{{ asset('storage/'.$review->customer->image) }}" 
                                     alt="Profile Image" class="rounded-circle img-fluid" style="width:50px; height:50px;">
                            @else
                                <img src="{{ asset('assets/images/default-profile-pic.jpg') }}" 
                                     alt="Profile Image" class="rounded-circle img-fluid" style="width:50px; height:50px;">
                            @endif
                        </div>
                        <div>
                            <p class="mb-0 fw-bold">{{ $review->customer->name }}</p>
                            <small class="text-muted">Reviewed on {{ $review->created_at ? $review->created_at->format('d M, Y') : 'N/A' }}</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    @empty
        <div class="col-12">
            <div class="alert alert-info">No reviews found for this filter.</div>
        </div>
    @endforelse
</div>
