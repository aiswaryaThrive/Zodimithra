<?php

namespace App\Http\Controllers;

use App\Models\AdminSetting;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    
     public function index()
    {
         $settings = AdminSetting::all()
        ->pluck('value', 'key');


        return response()->json([
        'status' => true,
        'data' => $settings
    ]);
    }


    public function update(Request $request)
    {


        $request->validate([
            'min_chat_balance' => 'required|numeric',
            'enable_custom_chat_time' => 'required|boolean',
            'extra_minutes_for_chat' => 'required|integer',
            'early_recharge_popup_time' => 'required|integer'
        ]);

        $settings = AdminSetting::first();
        if(!$settings) $settings = AdminSetting::create($request->all());
        else $settings->update($request->all());

        return response()->json($settings);
    }
}
