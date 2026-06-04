@extends('layouts.app')

@section('content')
    <div class="page-wrapper">
        <div class="page-breadcrumb">
            <div class="row">
                <div class="col-12">
                    <div class="card shadow-sm">
                        <div class="card-body">
                            <h4 class="card-title mb-4">Application Settings</h4>

                            <form action="{{ route('settings.update') }}" method="POST">
                                @csrf
                                @method('PUT')

                                <div class="row g-4">

                                    <!-- Allow Custom Chat Time -->
                                    <div class="col-md-6">
                                        <label class="form-label fw-bold">Allow Custom Chat Time</label>
                                        <select name="allow_custom_chat_time" class="form-select">
                                            <option value="1"
                                                {{ old('allow_custom_chat_time', $settings['allow_custom_chat_time'] ?? '') == 1 ? 'selected' : '' }}>
                                                Yes</option>
                                            <option value="0"
                                                {{ old('allow_custom_chat_time', $settings['allow_custom_chat_time'] ?? '') == 0 ? 'selected' : '' }}>
                                                No</option>
                                        </select>
                                    </div>

                                    <!-- Default Chat Minutes -->
                                    <div class="col-md-6">
                                        <label class="form-label fw-bold">Default Chat Minutes</label>
                                        <input type="number" name="default_chat_minutes" class="form-control"
                                            value="{{ old('default_chat_minutes', $settings['default_chat_minutes'] ?? 10) }}"
                                            min="1">
                                    </div>

                                    <!-- Extra Minutes -->
                                    <div class="col-md-6" id="extra-minutes-field">
                                        <label class="form-label fw-bold">Extra Minutes</label>
                                        <input type="number" name="extra_minutes" class="form-control"
                                            value="{{ old('extra_minutes', $settings['extra_minutes'] ?? 0) }}"
                                            min="0">
                                    </div>

                                    <!-- Popup Before End Minutes -->
                                    <div class="col-md-6">
                                        <label class="form-label fw-bold">Popup Before End Minutes</label>
                                        <input type="number" name="popup_before_end_minutes" class="form-control"
                                            value="{{ old('popup_before_end_minutes', $settings['popup_before_end_minutes'] ?? 2) }}"
                                            min="1">
                                    </div>

                                    <!-- Minimum Wallet Balance -->
                                    <div class="col-md-6">
                                        <label class="form-label fw-bold">Minimum Wallet Balance</label>
                                        <input type="number" step="0.01" name="minimum_wallet_balance"
                                            class="form-control"
                                            value="{{ old('minimum_wallet_balance', $settings['minimum_wallet_balance'] ?? 0) }}"
                                            min="0">
                                    </div>

                                    <!-- Allow Overdraft -->
                                    <div class="col-md-6">
                                        <label class="form-label fw-bold">Allow Overdraft</label>
                                        <select name="allow_overdraft" id="allow-overdraft" class="form-select">
                                            <option value="1"
                                                {{ old('allow_overdraft', $settings['allow_overdraft'] ?? '') == 1 ? 'selected' : '' }}>
                                                Yes</option>
                                            <option value="0"
                                                {{ old('allow_overdraft', $settings['allow_overdraft'] ?? '') == 0 ? 'selected' : '' }}>
                                                No</option>
                                        </select>
                                    </div>

                                    <!-- Platform Fee -->
                                    <div class="col-md-6">
                                        <label class="form-label fw-bold">Platform Fee (%)</label>
                                        <input type="number" step="0.1" name="platform_fee" class="form-control"
                                            value="{{ $settings['platform_fee'] ?? '' }}" min="0">
                                    </div>

                                    <div class="mt-4">
                                        <button type="submit" class="btn btn-primary px-4">Save Settings</button>
                                    </div>

                                </div> <!-- row end -->
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection

@push('scripts')
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const allowOverdraft = document.getElementById('allow-overdraft');
            const extraMinutesField = document.getElementById('extra-minutes-field');

            function toggleExtraMinutes() {
                if (allowOverdraft.value === '0') {
                    extraMinutesField.style.display = 'none';
                } else {
                    extraMinutesField.style.display = 'block';
                }
            }

            // Run once on load
            toggleExtraMinutes();

            // Listen for changes
            allowOverdraft.addEventListener('change', toggleExtraMinutes);
        });
    </script>
@endpush
