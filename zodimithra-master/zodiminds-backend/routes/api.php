<?php


use App\Http\Controllers\AdminController;
use App\Http\Controllers\Api\AiController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\LoveCalculatorController;
use App\Http\Controllers\Api\Astrologer\AstrologerController;
use App\Http\Controllers\Api\Astrologer\AstroContentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ChatController;
use App\Http\Controllers\Api\AppController;
use App\Http\Controllers\Api\Customer\CustomerController;
use App\Http\Controllers\Api\Customer\WalletController;
use App\Http\Controllers\Api\DailyMantraController;
use App\Http\Controllers\Api\AstrovlogController as ApiAstrovlogController;
use App\Http\Controllers\Api\LiveSessionController;
use App\Http\Controllers\Api\OnboardingController;
use App\Http\Controllers\Api\SubscriptionController;
use App\Http\Controllers\Api\MantraController;
use App\Http\Controllers\Api\HoroscopeController;
use App\Http\Controllers\Api\ProkeralaController;
use App\Http\Controllers\Api\VedikaController;
use App\Http\Controllers\Api\TarotController;
use App\Http\Controllers\Api\VedicAstroTarotController;
use App\Http\Controllers\Api\ShubhDinController;
use App\Http\Controllers\OtherController;
use App\Http\Controllers\SubscriptionController as ControllersSubscriptionController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Route;




Route::post('/login', function (Request $request) {
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    if (!Auth::attempt($request->only('email', 'password'))) {
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    $user = Auth::user();
    $token = $user->createToken('api-token')->plainTextToken;

    return response()->json([
        'token' => $token,
        'user' => $user,
    ]);
});


// Broadcasting auth — must be outside the route group so it's registered
// under auth:sanctum (not the default web/session guard).
Route::post('/broadcasting/auth', function (Request $request) {
    return Broadcast::auth($request);
})->middleware('auth:sanctum');

Route::group(['middleware' => ['auth:sanctum']], function () {


    // astrologers
    Route::get('/astrologers', [AppController::class, 'getAstrologers']);

    Route::get('/online/astrologers', [AppController::class, 'getOnlineAstrologers']);
    Route::get('/astrologers/{id}', [AppController::class, 'getAstrologer']);


    Route::get('/user/{id}', [AuthController::class, 'getUser']);

    // List all users available to chat
    Route::get('/chat/users', [ChatController::class, 'getUsers']);

    // Get all conversations for the authenticated user
    Route::get('/chat/conversations', [ChatController::class, 'getConversations']);

    // Send a chat request to an astrologer
    Route::post('/chat/request', [ChatController::class, 'sendChatRequest']);

    // Accept a chat request (astrologer side)
    Route::post('/chat/request/{id}/accept', [ChatController::class, 'acceptChatRequest']);

    // Mark messages as read
    Route::post('/chat/{conversationId}/read', [ChatController::class, 'markAsRead']);

    // Start/find a conversation with a user
    Route::post('/chat/start/{userId}', [ChatController::class, 'startConversation']);

    // Get all messages in a conversation
    Route::get('/chat/{conversationId}/messages', [ChatController::class, 'getMessages']);

    // Send a new message in a conversation
    Route::post('/chat/{conversationId}/send', [ChatController::class, 'sendMessage']);

    // Start a paid chat session
    Route::post('/chat/start-paid/{astrologerId}', [ChatController::class, 'startPaidChat']);

    //update chat session status
    Route::post('chat/session/{chatSessionId}/update', [ChatController::class, 'updateChatSession']);

    //get session from conversation id
    Route::get('/chat/session/{conversationId}', [ChatController::class, 'getChatSession']);


    // Complete user registration after OTP verification
    Route::post('/complete-registration', [OnboardingController::class, 'completeRegistration']);
    Route::get('/zodiac', [CustomerController::class, 'getZodiacInfo']);

    Route::get('/daily-mantra', [DailyMantraController::class, 'getDailyMantra']);
    Route::get('/tarot/cards', [TarotController::class, 'getAllCards']);
    Route::get('/tarot/daily-draw', [TarotController::class, 'getDailyDraw']);
    Route::get('/tarot/card-of-day', [VedicAstroTarotController::class, 'dailyCard']);
    Route::get('/tarot/yes-no', [VedicAstroTarotController::class, 'yesNo']);
    Route::get('/astrovlogs', [ApiAstrovlogController::class, 'index']);
    Route::post('/astrovlogs/{id}/view', [ApiAstrovlogController::class, 'recordView']);
    Route::post('/find-nakshatra', [OnboardingController::class, 'getNakshatra']);


    //astrologer specialization update
    Route::get('/specializations', [AstrologerController::class, 'getSpecializations']);
    Route::get('/languages', [AstrologerController::class, 'getLanguages']);
    Route::post('/astrologer/update-specializations', [AstrologerController::class, 'updateSpecializations']);
    //store astrologer rating
    Route::post('/astrologers/{astrologer}/rate', [CustomerController::class, 'storeAstrologerRating']);



    Route::post('/admin/settings', [AdminController::class, 'updateSettings']);
    Route::get('/admin/settings', [AdminController::class, 'index']);


    // AI
    Route::get('/ai-insight', [AiController::class, 'getAiInsight']);

    Route::post('/ai/chat/start', [AiController::class, 'startAiConversation']);
    // Send a message to the AI (and get response)
    Route::post('/ai/chat/{conversationId}/send', [AiController::class, 'sendMessage']);
    // Get all messages in a conversation
    Route::get('/ai/chat/{conversationId}/messages', [AiController::class, 'getMessages']);

    // Love Calculator
    Route::post('/love-calculator', [LoveCalculatorController::class, 'calculate']);

    // Shubh Din Finder
    Route::post('/shubh-din/generate', [ShubhDinController::class, 'generate']);

    // Horoscope
    Route::prefix('horoscope')->group(function () {
        Route::get('/daily', [HoroscopeController::class, 'daily']);
        Route::get('/weekly', [HoroscopeController::class, 'weekly']);
        Route::get('/monthly', [HoroscopeController::class, 'monthly']);
        Route::get('/yearly', [HoroscopeController::class, 'yearly']);
    });



    //assign task to the customers
    Route::post('/customers/{customerId}/task', [AstrologerController::class, 'assignTask']);
    //get tasks assigned by astrologer
    Route::get('/astrologer/tasks', [AstrologerController::class, 'getAssignedTasks']);

    //get tasks for customer
    Route::get('/customer/tasks', [CustomerController::class, 'getTasks']);

    //update task status by customer
    Route::post('/customer/tasks/{taskId}/update-status', [CustomerController::class, 'updateTaskStatus']);

    //customer wallet routes
    Route::prefix('wallet')->group(function () {
        Route::get('/balance', [WalletController::class, 'balance']);
        Route::post('/deposit', [WalletController::class, 'deposit']);
        Route::post('/withdraw', [WalletController::class, 'withdraw']);
        Route::post('/transfer', [WalletController::class, 'transfer']);
        Route::get('/transactions', [WalletController::class, 'transactions']);
        Route::get('/transfers', [WalletController::class, 'transfers']);
    });


    //Subscription
    Route::get('/subscription-plans', [SubscriptionController::class, 'index']);
    Route::post('/subscribe', [SubscriptionController::class, 'subscribe']);


    //Live sessions
    // Route::post('/live-session', [LiveSessionController::class, 'store']);
    Route::get('/live-sessions', [LiveSessionController::class, 'getAllLiveSessions']);
    Route::get('/live-sessions/upcoming', [LiveSessionController::class, 'getUpcomingSessions']);
    Route::post('/zoom/signature', [LiveSessionController::class, 'signature'])->name('zoom.signature');

    //Plan
    Route::post('/purchase/plan', [AstrologerController::class, 'createPlan']);

    //Services
    Route::get('/services', [AppController::class, 'getServices']);
    Route::get('/wellbeing-categories', [\App\Http\Controllers\Api\WellbeingCategoryController::class, 'index']);
    Route::get('/listen-categories', [\App\Http\Controllers\Api\ListenCategoryController::class, 'index']);
    Route::get('/listen-items/{category_slug}', [\App\Http\Controllers\Api\ListenItemController::class, 'getByCategory']);
    Route::post('/listen-items/{listenItem}/play', [\App\Http\Controllers\Api\ListenItemController::class, 'incrementPlayCount']);

    // Mantras
    Route::get('/mantras', [MantraController::class, 'index']);
    Route::get('/mantra-categories', [MantraController::class, 'categories']);
    Route::get('/creators/search', [MantraController::class, 'searchCreators']);
    Route::post('/mantras', [MantraController::class, 'store']);

    // Healing Module
    Route::get('/healing/services', [\App\Http\Controllers\Api\HealingController::class, 'getServices']);
    Route::get('/healing/healers', [\App\Http\Controllers\Api\HealingController::class, 'getHealers']);
    Route::middleware('auth:sanctum')->post('/healing/book', [\App\Http\Controllers\Api\HealingController::class, 'bookSession']);
    Route::middleware('auth:sanctum')->get('/my-healing-bookings', [\App\Http\Controllers\Api\HealingController::class, 'myBookings']);

    // Events
    Route::get('/events', [\App\Http\Controllers\Api\EventController::class, 'index']);
    Route::post('/events', [\App\Http\Controllers\Api\EventController::class, 'store']);
    Route::delete('/events/{id}', [\App\Http\Controllers\Api\EventController::class, 'destroy']);

    //Contents
    Route::get('/contents', [AppController::class, 'getContents']);
    Route::get('/astro-contents', [AstroContentController::class, 'index']);
    Route::post('/astro-contents', [AstroContentController::class, 'store']);
    Route::get('/astro-contents/{id}', [AstroContentController::class, 'show']);
    Route::post('/astro-contents/{id}', [AstroContentController::class, 'update']);
    Route::delete('/astro-contents/{id}', [AstroContentController::class, 'destroy']);
    Route::post('/content/{id}/save', [AppController::class, 'toggleSave']);
    Route::get('/content/saved', [CustomerController::class, 'getSavedContent']);

    //Profile
    Route::post('/profile/update', [CustomerController::class, 'updateProfile']);
    Route::get('/get-user-details', [AppController::class, 'getUserDetails']);
    Route::get('/family-members', [\App\Http\Controllers\Api\Customer\FamilyMemberController::class, 'index']);
    Route::post('/family-members', [\App\Http\Controllers\Api\Customer\FamilyMemberController::class, 'store']);

    // Prokerala Astrology Proxy (token cached in Laravel)
    Route::get('/astrology/token', [ProkeralaController::class, 'getToken']);
    Route::get('/astrology/{path}', [ProkeralaController::class, 'proxy'])->where('path', '.*');

    // Vedika Astrology Proxy (API key cached in env)
    Route::match(['GET', 'POST'], '/vedika/{path}', [VedikaController::class, 'proxy'])->where('path', '.*');

    // Orders
    Route::get('/my-orders', [OrderController::class, 'myOrders']);
    Route::get('/orders/{type}/{id}', [OrderController::class, 'show']);

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::delete('/delete-account', [AuthController::class, 'deleteAccount']);
    Route::get('/get-wallet-balance', [OtherController::class, 'Userbalance']);
});



//Authentication 

Route::post('/send-otp', [AuthController::class, 'sendOtp']);
Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
// Route::post('/register', [AuthController::class, 'registerUser']);
Route::get('/astrovlogs/{id}/stream', [ApiAstrovlogController::class, 'stream'])->name('api.astrovlogs.stream');





// ─── E-Pooja Public Routes ────────────────────────────────────────────────
Route::get('/pooja-categories', [\App\Http\Controllers\Api\PoojaController::class, 'categories']);
Route::get('/poojas', [\App\Http\Controllers\Api\PoojaController::class, 'index']);
Route::get('/poojas/{pooja}', [\App\Http\Controllers\Api\PoojaController::class, 'show']);

// ─── E-Pooja Authenticated Routes ────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/poojas/{pooja}/rate', [\App\Http\Controllers\Api\PoojaController::class, 'rate']);
    Route::post('/poojas/{pooja}/book', [\App\Http\Controllers\Api\PoojaController::class, 'book']);
    Route::get('/my-pooja-bookings', [\App\Http\Controllers\Api\PoojaController::class, 'myBookings']);
});

// ─── Slot-Based Availability Routes ──────────────────────────────────────
Route::get('/service-available-dates', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'availableDates']);
Route::get('/service-slots', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/admin/service-availabilities', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'indexAdmin']);
    Route::post('/admin/service-availabilities', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'store']);
    Route::delete('/admin/service-availabilities/{availability}', [\App\Http\Controllers\Api\ServiceAvailabilityController::class, 'destroy']);
});

Route::post('/baby-names/generate', [\App\Http\Controllers\Api\BabyNameController::class, 'generate']);

// ─── Vastu Shastra Public Routes ────────────────────────────────────────
Route::get('/vastu-categories', [\App\Http\Controllers\Api\VastuController::class, 'categories']);
Route::get('/vastus', [\App\Http\Controllers\Api\VastuController::class, 'index']);
Route::get('/vastu-rules', [\App\Http\Controllers\Api\VastuController::class, 'getRules']);
Route::get('/vastus/{vastu}', [\App\Http\Controllers\Api\VastuController::class, 'show']);

// ─── Vastu Shastra Authenticated Routes ──────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/vastus/{vastu}/rate', [\App\Http\Controllers\Api\VastuController::class, 'rate']);
    Route::post('/vastus/{vastu}/book', [\App\Http\Controllers\Api\VastuController::class, 'book']);
    Route::get('/my-vastu-bookings', [\App\Http\Controllers\Api\VastuController::class, 'myBookings']);
});

// ─── Dhyana (Audio Therapy) ───────────────────────────────────────────────
Route::prefix('dhyana')->middleware('auth:sanctum')->group(function () {
    Route::get('/config', [\App\Http\Controllers\Api\DhyanaController::class, 'config']);
    Route::post('/sessions/start', [\App\Http\Controllers\Api\DhyanaController::class, 'startSession']);
    Route::post('/sessions/{session}/complete', [\App\Http\Controllers\Api\DhyanaController::class, 'completeSession']);
    Route::post('/sessions/{session}/stop', [\App\Http\Controllers\Api\DhyanaController::class, 'stopSession']);
    Route::get('/sessions/history', [\App\Http\Controllers\Api\DhyanaController::class, 'history']);
});

// ─── Numerology Calculator ────────────────────────────────────────────────
Route::post('/numerology/calculate', [\App\Http\Controllers\Api\NumerologyCalculatorController::class, 'calculate']);

// ─── Numerology Public Routes ─────────────────────────────────────────────
Route::get('/numerology-services', [\App\Http\Controllers\Api\NumerologyController::class, 'index']);
Route::get('/numerology-services/{numerology}', [\App\Http\Controllers\Api\NumerologyController::class, 'show']);

// ─── Numerology Authenticated Routes ─────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/numerology-services/{numerology}/rate', [\App\Http\Controllers\Api\NumerologyController::class, 'rate']);
    Route::post('/numerology-services/{numerology}/book', [\App\Http\Controllers\Api\NumerologyController::class, 'book']);
    Route::get('/my-numerology-bookings', [\App\Http\Controllers\Api\NumerologyController::class, 'myBookings']);
});
