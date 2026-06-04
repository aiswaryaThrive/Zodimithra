<?php

namespace App\Http\Controllers;

use App\Models\Astrologer;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DashBoardController extends Controller
{
    
    public function index()
    {
        $user = Auth::user();
    
        $astrologersCount = Astrologer::count();
        $customersCount   = Customer::count();
    
        // Top 10 astrologers by rating (highest first)
        $topAstrologers = Astrologer::with('user') // eager-load related user
            ->orderByDesc('rating')
            ->take(10)
            ->get();
    
        return view('admin.dashboard.dashboard', compact(
            'user',
            'astrologersCount',
            'customersCount',
            'topAstrologers'
        ));
    }
    
}
