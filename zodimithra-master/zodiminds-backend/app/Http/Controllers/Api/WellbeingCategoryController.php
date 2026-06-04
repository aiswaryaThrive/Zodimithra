<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WellbeingCategory;
use Illuminate\Http\Request;

class WellbeingCategoryController extends Controller
{
    public function index()
    {
        $categories = WellbeingCategory::where('status', true)->latest()->get();
        return response()->json([
            'success' => true,
            'data' => $categories
        ]);
    }
}
