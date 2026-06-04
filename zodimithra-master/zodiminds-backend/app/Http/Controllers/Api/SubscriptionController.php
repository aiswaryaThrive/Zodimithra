<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AdminSetting;
use App\Models\Payout;
use App\Models\Plan;
use App\Models\Subscription;
use App\Models\SubscriptionUsage;
use App\Models\User;
use Bavix\Wallet\Models\Wallet;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SubscriptionController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
    
        // Get all active plans
        $plans = Plan::where('is_active', true)->get();
    
        $currentPlan = null;
    
        if ($user) {
            // Fetch user's active subscription with plan
            $currentSubscription = Subscription::where('user_id', $user->id)
                ->with('plan')
                ->latest()
                ->first();
    
            if ($currentSubscription && $currentSubscription->plan) {
                $plan = $currentSubscription->plan;
    
                // Fetch usage for this subscription
                $usage = SubscriptionUsage::where('subscription_id', $currentSubscription->id)->first();
    
                // Merge usage into plan data
                $plan->articles_viewed = $usage->articles_viewed ?? 0;
                $plan->webinars_attended = $usage->webinars_attended ?? 0;
    
                $currentPlan = $plan;
            }
        }
    
        return response()->json([
            'plans' => $plans,
            'current_plan' => $currentPlan,
        ]);
    }
    

    
    public function subscribe(Request $request)
    {
        $request->validate([
            'user_id'    => 'required|exists:users,id',
            'plan_id'    => 'required|exists:plans,id',
            'payment_id' => 'nullable|string|max:255',
        ]);

        $user = User::findOrFail($request->user_id);
        $plan = Plan::findOrFail($request->plan_id);

        // $wallet = Wallet::where('holder_id', $user->id)
        //                 ->where('holder_type', User::class)
        //                 ->first();


        $wallet = $user->wallet;   


        if (!$wallet) {
            return response()->json([
                'message' => 'Wallet not found for this user.'
            ], 404);
        }

        // if ($wallet->balanceFloat < $plan->price) {
        //     return response()->json([
        //         'message' => 'Insufficient wallet balance.',
        //         'required' => $plan->price,
        //         'available' => $wallet->balance
        //     ], 400);
        // }

        if ($wallet->balance < $plan->price) {
            return response()->json([
                'message' => 'Insufficient wallet balance.',
                'required' => $plan->price,
                'available' => $wallet->balanceFloat
            ], 400);
        }
        
        DB::beginTransaction();
        try {
            $planamount = $plan->price;
            $wallet->withdraw($planamount);
            $wallet->save();

            $wallet->refresh(); 

            $startDate = Carbon::now();
            $endDate   = $startDate->copy()->addDays($plan->duration_days);

            $subscription = Subscription::create([
                'user_id'    => $user->id,
                'plan_id'    => $plan->id,
                'start_date' => $startDate,
                'end_date'   => $endDate,
                'status'     => 'active',
                'payment_id' => $request->payment_id,
            ]);

        
            $astrologer = $plan->user->astrologer; 



            if ($astrologer) {
                $platformFee = AdminSetting::where('key', 'platform_fee')->value('value') ?? ''; 
                $commissionRate = $astrologer->commission_rate > 0 ? $astrologer->commission_rate : $platformFee;

                // $commissionRate = $astrologer->commission_rate ?? $platformFee;
                info($commissionRate);

                $platformFee = ($planamount * $commissionRate) / 100;
                $netAmount   = $planamount - $platformFee;

                Payout::create([
                    'astrologer_id' => $astrologer->user_id,
                    'gross_amount'  => $planamount,
                    'platform_fee'  => $platformFee,
                    'net_amount'    => $netAmount,
                    'status'        => 'pending',
                    'payment_method'=> 'wallet',
                ]);
            }

            DB::commit();

            return response()->json([
                'message' => 'Subscription created successfully.',
                'subscription' => $subscription,
                'plan' => $plan,
                'wallet_balance' => $wallet->balance
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Subscription failed.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

}
