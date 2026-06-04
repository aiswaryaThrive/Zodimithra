<?php

namespace App\Http\Controllers;

use App\Models\ListenCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ListenCategoryController extends Controller
{
    public function index()
    {
        $categories = ListenCategory::latest()->paginate(10);
        return view('admin.listen_categories.index', compact('categories'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|unique:listen_categories',
            'description' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'item_count' => 'nullable|integer|min:0',
            'item_label' => 'nullable|string|max:255',
            'status' => 'boolean',
        ]);

        $data = $request->only('name', 'description', 'item_count', 'item_label', 'status');

        if ($request->filled('slug')) {
            $data['slug'] = Str::slug($request->slug);
        }

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('listen/images', 'public');
        }

        ListenCategory::create($data);

        return redirect()->route('listen-categories.index')->with('success', 'Listen Category created successfully.');
    }

    public function update(Request $request, ListenCategory $listenCategory)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|unique:listen_categories,slug,' . $listenCategory->id,
            'description' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'item_count' => 'nullable|integer|min:0',
            'item_label' => 'nullable|string|max:255',
            'status' => 'boolean',
        ]);

        $data = $request->only('name', 'description', 'item_count', 'item_label', 'status');

        if ($request->filled('slug')) {
            $data['slug'] = Str::slug($request->slug);
        } else {
            $data['slug'] = Str::slug($request->name);
        }

        if ($request->hasFile('image')) {
            if ($listenCategory->image) {
                Storage::disk('public')->delete($listenCategory->image);
            }
            $data['image'] = $request->file('image')->store('listen/images', 'public');
        }

        $listenCategory->update($data);

        return redirect()->route('listen-categories.index')->with('success', 'Listen Category updated successfully.');
    }

    public function destroy(ListenCategory $listenCategory)
    {
        if ($listenCategory->image) {
            Storage::disk('public')->delete($listenCategory->image);
        }
        $listenCategory->delete();

        return redirect()->route('listen-categories.index')->with('success', 'Listen Category deleted successfully.');
    }
}
