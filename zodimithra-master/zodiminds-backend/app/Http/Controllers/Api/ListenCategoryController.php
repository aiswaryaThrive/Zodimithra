<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ListenCategory;
use Illuminate\Http\Request;

class ListenCategoryController extends Controller
{
    /**
     * Display a listing of active listen categories.
     */
    public function index()
    {
        $categories = ListenCategory::where('status', true)->latest()->get();
        return response()->json([
            'success' => true,
            'data' => $categories
        ]);
    }
}
