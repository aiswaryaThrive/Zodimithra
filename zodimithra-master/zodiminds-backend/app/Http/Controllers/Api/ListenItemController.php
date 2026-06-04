<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ListenCategory;
use App\Models\ListenItem;
use Illuminate\Http\Request;

class ListenItemController extends Controller
{
    /**
     * Get listen items by category slug.
     */
    public function getByCategory($slug)
    {
        $category = ListenCategory::where('slug', $slug)->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Category not found'
            ], 404);
        }

        $items = ListenItem::where('category_id', $category->id)
            ->where('status', true)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'category' => $category,
            'data' => $items
        ]);
    }

    public function incrementPlayCount(ListenItem $listenItem)
    {
        $listenItem->increment('play_count');

        return response()->json([
            'success' => true,
            'play_count' => $listenItem->play_count
        ]);
    }
}
