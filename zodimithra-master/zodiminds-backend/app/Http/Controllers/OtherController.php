<?php

namespace App\Http\Controllers;

use App\Models\AdminSetting;
use App\Models\Astrologer;
use App\Models\Rating;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OtherController extends Controller
{
    public function getCustomerReviews(Request $request)
    {
        $query = Rating::with(['astrologer.user', 'customer']);

        if ($request->ajax()) {
            if ($request->filled('astrologer_id')) {
                $query->where('astrologer_id', $request->astrologer_id);
            }

            if ($request->filled('rating')) {
                $query->where('rating', '>=', $request->rating);
            }

            $reviews = $query->latest()->get();
            return view('admin.review.partial.list', compact('reviews'))->render();
        }

        $reviews = $query->latest()->get();
        $astrologers = Astrologer::with('user')->get();

        return view('admin.review.index', compact('reviews', 'astrologers'));
    }

    public function adminSettings()
    {
        $settings = AdminSetting::pluck('value', 'key')->toArray();
        return view('admin.settings.index', compact('settings'));
    }


    public function updateSetting(Request $request)
    {
        $data = $request->only([
            'allow_custom_chat_time',
            'default_chat_minutes',
            'extra_minutes',
            'popup_before_end_minutes',
            'minimum_wallet_balance',
            'allow_overdraft',
            'platform_fee'
        ]);

        foreach ($data as $key => $value) {
            AdminSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return redirect()
            ->route('settings')
            ->with('success', 'Settings updated successfully.');
    }

    public function Userbalance(Request $request)
    {
        $userId = $request->id ?? Auth::id();

        if (!$userId) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $user = User::find($userId);

        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // Using bavix/laravel-wallet balance or fallback
        $balance = 0;
        try {
            $balance = $user->balance; // bavix balance
        } catch (\Exception $e) {
            // Fallback if wallet relation exists manually
            if ($user->wallet) {
                $balance = $user->wallet->balance;
            }
        }

        return response()->json([
            'balance' => $balance,
            'balanceInt' => (int)$balance,
            'formatted' => number_format($balance, 2)
        ]);
    }
}
