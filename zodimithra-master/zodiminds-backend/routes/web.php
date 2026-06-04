<?php

use App\Http\Controllers\LiveSessionController;
use App\Http\Controllers\TagController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\AstrologerController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\ContentController;
use App\Http\Controllers\DashBoardController;
use App\Http\Controllers\OtherController;
use App\Http\Controllers\PayoutController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\SubscriptionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WellbeingCategoryController;
use App\Http\Controllers\AstrovlogController;
use App\Http\Controllers\DailyMantraController;
use App\Models\Astrologer;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('/', [DashBoardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/account-termination', function () {
    return view('account-termination');
})->name('account.termination');

Route::get('/support', function () {
    return view('support');
})->name('support');



Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});




Route::middleware(['auth'])->group(function () {


    Route::resource('astrologer', AstrologerController::class);

    Route::resource('customer', CustomerController::class);

    Route::resource('astrovlogs', AstrovlogController::class);


    //contents

    Route::get('/contents', [ContentController::class, 'index'])->name('contents.index');
    Route::get('/contents/{contentId}/edit', [ContentController::class, 'edit'])->name('contents.edit');
    Route::get('/contents/create', [ContentController::class, 'create'])->name('contents.create');
    Route::post('/contents/store', [ContentController::class, 'store'])->name('contents.store');
    Route::put('/contents/{content}', [ContentController::class, 'update'])->name('contents.update');
    Route::delete('/contents/{contentId}', [ContentController::class, 'destroy'])->name('contents.destroy');

    //live sessions
    Route::get('/live-sessions-astrologers', [LiveSessionController::class, 'index'])->name('livesessions.index');
    Route::get('/live-sessions-astrologers/create', [LiveSessionController::class, 'create'])->name('livesessions.create');
    Route::post('/live-sessions-astrologers', [LiveSessionController::class, 'store'])->name('livesessions.store');
    Route::get('/live-sessions-astrologers/{id}/edit', [LiveSessionController::class, 'edit'])->name('livesessions.edit');
    Route::put('/live-sessions-astrologers/{id}', [LiveSessionController::class, 'update'])->name('livesessions.update');
    Route::delete('/live-sessions-astrologers/{id}', [LiveSessionController::class, 'destroy'])->name('livesessions.destroy');


    //tags

    Route::get('/tags', [TagController::class, 'index'])->name('tags.index');
    Route::post('/tag', [TagController::class, 'store'])->name('tags.store');
    Route::get('/tags/{tagId}/edit', [TagController::class, 'edit'])->name('tags.edit');
    Route::put('/tags/{tagId}', [TagController::class, 'update'])->name('tags.update');
    Route::delete('/tags/{tagId}', [TagController::class, 'destroy'])->name('tags.destroy');

    //specializations

    Route::get('/specializations', [AstrologerController::class, 'getSpecs'])->name('spec.index');
    Route::post('/spec-store', [AstrologerController::class, 'createSpec'])->name('spec.store');
    Route::put('/spec/{id}', [AstrologerController::class, 'updateSpec'])->name('spec.update');
    Route::delete('/specs/{specId}', [AstrologerController::class, 'deleteSpecs'])->name('spec.destroy');


    //tasks
    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
    Route::get('/tasks/{taskId}/edit', [TaskController::class, 'edit'])->name('tasks.edit');
    Route::put('/tasks/{taskId}', [TaskController::class, 'update'])->name('tasks.update');
    Route::delete('/tasks/{taskId}', [TaskController::class, 'destroy'])->name('tasks.destroy');

    //Review
    Route::get('/reviews', [OtherController::class, 'getCustomerReviews'])->name('reviews.index');

    //Settings
    Route::get('/settings', [OtherController::class, 'adminSettings'])->name('settings');
    Route::put('/settings', [OtherController::class, 'updateSetting'])->name('settings.update');


    //Subscriptions

    Route::get('/subscriptions', [SubscriptionController::class, 'getSubscriptions'])->name('subscriptions.index');
    Route::get('/subscriptions/{id}', [SubscriptionController::class, 'getSubscription'])->name('subscriptions.show');
    Route::delete('/subscriptions/{id}', [SubscriptionController::class, 'deleteSubscription'])->name('subscriptions.destroy');

    Route::get('/plans', [SubscriptionController::class, 'getPlans'])->name('plans.index');
    Route::post('/plan-store', [SubscriptionController::class, 'createPlan'])->name('plans.store');
    Route::put('/plans/{id}', [SubscriptionController::class, 'updatePlan'])->name('plans.update');
    Route::delete('/plans/{id}', [SubscriptionController::class, 'deletePlan'])->name('plans.destroy');

    Route::post('customer/{id}/add-balance', [CustomerController::class, 'addBalance'])->name('customer.addBalance');


    //payout
    Route::get('/payouts', [PayoutController::class, 'index'])->name('payouts.index');
    Route::get('/api/payouts', [PayoutController::class, 'getPayouts'])->name('payouts.data');
    Route::post('/payouts/update', [PayoutController::class, 'updatePayout'])->name('payouts.update');
    Route::post('/payouts/{id}/mark-paid', [PayoutController::class, 'markAsPaid'])->name('payments.mark-paid');
    Route::get('/payments/data', [PayoutController::class, 'getPayments'])->name('payments.data');
    Route::get('/payouts/{id}', [PayoutController::class, 'show'])->name('payouts.show');


    //Services
    Route::resource('services', ServiceController::class);

    // Wellbeing Categories
    Route::resource('wellbeing-categories', WellbeingCategoryController::class);

    // Daily Mantras
    Route::resource('daily-mantras', DailyMantraController::class)->except(['create', 'edit']);

    // Mantra & Tarot Management
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::resource('tarot-cards', \App\Http\Controllers\Admin\TarotCardController::class);
        Route::resource('mantras', \App\Http\Controllers\Admin\MantraController::class);
        Route::resource('mantra-categories', \App\Http\Controllers\Admin\MantraCategoryController::class);
        Route::resource('creators', \App\Http\Controllers\Admin\CreatorController::class);
        Route::resource('languages', \App\Http\Controllers\Admin\LanguageController::class);
        Route::resource('creator-roles', \App\Http\Controllers\Admin\CreatorRoleController::class);
        Route::resource('healing-services', \App\Http\Controllers\Admin\HealingServiceController::class);
        Route::get('healing-bookings', [\App\Http\Controllers\Admin\HealingServiceController::class, 'bookings'])->name('healing-bookings.index');
        Route::patch('healing-bookings/{booking}/status', [\App\Http\Controllers\Admin\HealingServiceController::class, 'updateBookingStatus'])->name('healing-bookings.status');
        Route::resource('bookings', \App\Http\Controllers\Admin\BookingController::class)->only(['index', 'update', 'destroy']);

        // Service Availabilities Master Management
        Route::get('availabilities', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'indexPage'])->name('availabilities.index');

        // Service Availabilities (AJAX)
        Route::get('service-availabilities', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'indexAdmin'])->name('service-availabilities.ajax.index');
        Route::post('service-availabilities', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'store'])->name('service-availabilities.ajax.store');
        Route::put('service-availabilities/{availability}', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'update'])->name('service-availabilities.ajax.update');
        Route::delete('service-availabilities/{availability}', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'destroy'])->name('service-availabilities.ajax.destroy');

        // E-Pooja Module
        Route::resource('poojas', \App\Http\Controllers\Admin\PoojaController::class)->except(['show', 'create', 'edit']);
        Route::resource('pooja-categories', \App\Http\Controllers\Admin\PoojaCategoryController::class)->except(['show', 'create', 'edit']);
        Route::get('pooja-bookings', [\App\Http\Controllers\Admin\PoojaController::class, 'bookings'])->name('pooja-bookings.index');
        Route::patch('pooja-bookings/{booking}/status', [\App\Http\Controllers\Admin\PoojaController::class, 'updateBookingStatus'])->name('pooja-bookings.status');

        // Vastu Shastra Module
        Route::resource('vastus', \App\Http\Controllers\Admin\VastuController::class)->except(['show', 'create', 'edit']);
        Route::resource('vastu-categories', \App\Http\Controllers\Admin\VastuCategoryController::class)->except(['show', 'create', 'edit']);
        Route::resource('vastu-rules', \App\Http\Controllers\Admin\VastuRuleController::class);
        Route::get('vastu-bookings', [\App\Http\Controllers\Admin\VastuController::class, 'bookings'])->name('vastu-bookings.index');
        Route::patch('vastu-bookings/{booking}/status', [\App\Http\Controllers\Admin\VastuController::class, 'updateBookingStatus'])->name('vastu-bookings.status');

        // Dhyana Module
        Route::get('dhyana', [\App\Http\Controllers\Admin\DhyanaController::class, 'index'])->name('dhyana.index');
        Route::post('dhyana/bg-music', [\App\Http\Controllers\Admin\DhyanaController::class, 'storeBgMusic'])->name('dhyana.bg-music.store');
        Route::put('dhyana/bg-music/{id}', [\App\Http\Controllers\Admin\DhyanaController::class, 'updateBgMusic'])->name('dhyana.bg-music.update');
        Route::delete('dhyana/bg-music/{id}', [\App\Http\Controllers\Admin\DhyanaController::class, 'destroyBgMusic'])->name('dhyana.bg-music.destroy');
        Route::post('dhyana/vocal-guides', [\App\Http\Controllers\Admin\DhyanaController::class, 'storeVocalGuide'])->name('dhyana.vocal-guides.store');
        Route::put('dhyana/vocal-guides/{id}', [\App\Http\Controllers\Admin\DhyanaController::class, 'updateVocalGuide'])->name('dhyana.vocal-guides.update');
        Route::delete('dhyana/vocal-guides/{id}', [\App\Http\Controllers\Admin\DhyanaController::class, 'destroyVocalGuide'])->name('dhyana.vocal-guides.destroy');
        Route::post('dhyana/vocal-guides/{id}/set-active', [\App\Http\Controllers\Admin\DhyanaController::class, 'setActiveVocalGuide'])->name('dhyana.vocal-guides.set-active');
        // Numerology Module
        Route::resource('numerology', \App\Http\Controllers\Admin\NumerologyController::class)->except(['show', 'create', 'edit']);
        Route::get('numerology-bookings', [\App\Http\Controllers\Admin\NumerologyController::class, 'bookings'])->name('numerology-bookings.index');
        Route::patch('numerology-bookings/{booking}/status', [\App\Http\Controllers\Admin\NumerologyController::class, 'updateBookingStatus'])->name('numerology-bookings.status');
    });

    //live Sessions
    Route::get('/live-sessions', [LiveSessionController::class, 'index']);
    Route::post('/live-sessions', [LiveSessionController::class, 'store'])->name('livesession.store');


    Route::get('/payouts/details/{id}', [PayoutController::class, 'showPayment'])->name('payouts.details');
});




require __DIR__ . '/auth.php';
