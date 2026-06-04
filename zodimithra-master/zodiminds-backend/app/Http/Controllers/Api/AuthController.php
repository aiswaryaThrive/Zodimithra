<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AstrologerResource;
use App\Http\Resources\CustomerResource;
use App\Models\Otp;
use App\Models\User;
use Bavix\Wallet\Models\Wallet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AuthController extends Controller
{
public function sendOtp(Request $request)
{


    // $otp = rand(1000, 9999); 
      $otp = '1234';
    $encryptedOtp = encrypt($otp);

    $expiry = now()->addMinutes(5); 

    $otpTableInstance = Otp::updateOrCreate(
        ['phone' => $request->phone],
        ['otp' => $encryptedOtp, 'expires_at' => $expiry]
    );

    return response()->json([
        'message' => 'OTP sent successfully',
        'otp'=>$otp, // Remove this line in production
    ], 200);
}


// public function verifyOtp(Request $request)
// {
//     $request->validate([
//         'phone' => 'required',
//         'otp'   => 'required|numeric',
//     ]);

//     $otpTableInstance = Otp::where('phone', $request->phone)->first();

//     if (!$otpTableInstance) {
//         return response()->json([
//             'message' => 'OTP expired or not found. Please resend.',
//         ], 400);
//     }

//     if (decrypt($otpTableInstance->otp) == $request->otp) {

//         // Find or create user
//         $user = User::firstOrCreate(
//             ['phone' => $request->phone],
//             ['name' => 'Guest', 'password' => bcrypt(str()->random(10))]
//         );

//         // Delete OTP
//         $otpTableInstance->delete();

//         // Delete all previous tokens to enforce single active token
//         $user->tokens()->delete();

//         // Create a new token
//         $token = $user->createToken('api-token')->plainTextToken;

//         // Choose resource
//         $resource = $user->hasRole('Astrologer') 
//             ? AstrologerResource::make($user)
//             : CustomerResource::make($user);

//         // Attach token & message
//         $resource->additional([
//             'token' => $token,
//             'message' => 'OTP verified successfully'
//         ]);

//         return $resource;
//     }

//     return response()->json([
//         'message' => 'Invalid OTP',
//     ], 400);
// }





public function verifyOtp(Request $request)
{
    $request->validate([
        'phone' => 'required',
        'otp' => 'required|numeric',
    ]);

    $otpTableInstance = Otp::where('phone', $request->phone)->first();

    if (!$otpTableInstance) {
        return response()->json(['message' => 'OTP expired or not found. Please resend.'], 400);
    }

        if (decrypt($otpTableInstance->otp) == $request->otp) {
            $user = User::firstOrCreate(
                ['phone' => $request->phone],
                ['name' => 'Guest', 'password' => bcrypt(str()->random(10))]
            );

            if (!$user->roles()->exists()) {
                $user->assignRole('Customer');
            }


        $otpTableInstance->delete();
        $token = $user->createToken($user->phone)->plainTextToken;

        // $resource = $user->hasRole('Astrologer')
        //     ? AstrologerResource::make($user)
        //     : CustomerResource::make($user);

        if ($user->hasRole('Astrologer')) {

        $astrologer = $user->astrologer()->first();

    return AstrologerResource::make($astrologer)->additional([
        'token' => $token,
        'message' => 'OTP verified successfully'
    ]);
    }

    return CustomerResource::make($user)->additional([
        'token' => $token,
        'message' => 'OTP verified successfully'
    ]);


        return $resource->additional([
            'token' => $token,
            'message' => 'OTP verified successfully'
        ]);
    }

    return response()->json(['message' => 'Invalid OTP'], 400);
}


public function getUser($id)
{
    $user = User::findOrFail($id);

    if ($user->hasRole('Astrologer')) {
        $user->load('astrologer.specializations', 'ratings');
        return new AstrologerResource($user->astrologer);
    }

    if ($user->hasRole('Customer')) {
        $user->load('customer');
        return new CustomerResource($user);
    }
}

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    public function deleteAccount(Request $request)
    {
        $user = $request->user();

        // Optional: delete profile image if exists
        if ($user->image) {
            Storage::disk('public')->delete($user->image);
        }

        // Delete tokens and user record
        $user->tokens()->delete();
        $user->delete();

        return response()->json([
            'message' => 'Account deleted successfully'
        ]);
    }
}