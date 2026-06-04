<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class WalletController extends Controller
{
    /**
     * Get current wallet balance
     */
    public function balance(Request $request)
    {
        $user = $request->user();

        // Using Spatie role check
        if (!$user->isCustomer()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        // Ensure wallet exists
        $wallet = $user->wallet ?? $user->wallet()->create([
            'name' => 'Main Wallet',
            'slug' => 'main'
        ]);

        // Load default card
        $card = $user->defaultCard;

        return response()->json([
            'balance' => $wallet->balance,
            'balance_formatted' => number_format($wallet->balance, 2),
            'currency' => 'INR',
            'is_customer' => $user->isCustomer(),
            'card' => $card ? [
                'card_holder_name' => $card->card_holder_name,
                'last_four' => $card->last_four,
                'card_type' => $card->card_type,
            ] : null,
        ]);
    }

    public function deposit(Request $request)
    {


        $validator = Validator::make($request->all(), [
            'amount' => 'required|numeric|min:1',
            'description' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $user = $request->user();

        if (!$user->isCustomer()) {
            return response()->json(['error' => 'oops'], 403);
        }

        // Ensure wallet exists
        $wallet = $user->wallet ?? $user->wallet()->create([
            'name' => 'Main Wallet',
            'slug' => 'main',
        ]);

        $amount = (float) $request->amount;
        // Deposit
        $wallet->deposit($request->amount, [
            'description' => $request->description ?? 'Wallet Recharge',
        ]);


        return response()->json([
            'message' => 'Amount deposited successfully',
            'balance' => $wallet->balance,
        ]);
    }



    public function withdraw(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'amount' => 'required|numeric|min:1',
            'description' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $user = $request->user();

        if (!$user->isCustomer()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        // Ensure wallet exists
        $wallet = $user->wallet ?? $user->wallet()->create([
            'name' => 'Main Wallet',
            'slug' => 'main',
        ]);

        // Check balance
        if ($wallet->balance < $request->amount) {
            return response()->json(['error' => 'Insufficient balance'], 400);
        }

        // Withdraw from wallet
        $wallet->withdraw($request->amount, [
            'description' => $request->description ?? 'Withdrawal',
        ]);

        return response()->json([
            'message' => 'Amount withdrawn successfully',
            'balance' => $wallet->balance,
        ]);
    }





    /**
     * Transfer amount to another customer
     */
    public function transfer(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'amount' => 'required|numeric|min:1',
            'receiver_id' => 'required|exists:users,id',
            'description' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $sender = $request->user();
        $receiver = User::find($request->receiver_id);

        if (!$sender->isCustomer() || !$receiver->isCustomer()) {
            return response()->json(['error' => 'Both sender and receiver must be customers'], 403);
        }

        if ($sender->balance < $request->amount) {
            return response()->json(['error' => 'Insufficient balance'], 400);
        }

        $sender->transfer($receiver, $request->amount, [
            'description' => $request->description ?? 'Transfer'
        ]);

        return response()->json([
            'message' => 'Amount transferred successfully',
            'balance' => $sender->balance,
        ]);
    }

    /**
     * Transaction history (deposits + withdrawals)
     */
    public function transactions(Request $request)
    {
        $user = $request->user();

        if (!$user->isCustomer()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $transactions = $user->transactions()->latest()->paginate(20);

        return response()->json($transactions);
    }

    /**
     * Transfer history (sent & received)
     */
    public function transfers(Request $request)
    {
        $user = $request->user();

        if (!$user->isCustomer()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $walletId = $user->wallet->id;

        $transfers = \Bavix\Wallet\Models\Transfer::where('from_id', $walletId)
            ->orWhere('to_id', $walletId)
            ->latest()
            ->paginate(20);

        return response()->json($transfers);
    }
}
