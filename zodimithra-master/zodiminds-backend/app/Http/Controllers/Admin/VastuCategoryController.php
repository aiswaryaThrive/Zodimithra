<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VastuCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class VastuCategoryController extends Controller
{
    public function index()
    {
        $categories = VastuCategory::withCount('vastus')->orderBy('name')->paginate(20);
        return view('admin.vastu_categories.index', compact('categories'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'  => 'required|string|max:255|unique:vastu_categories,name',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $data = ['name' => $request->name, 'slug' => Str::slug($request->name)];

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('vastu-categories', 'public');
        }

        VastuCategory::create($data);
        return back()->with('success', 'Category created successfully.');
    }

    public function update(Request $request, VastuCategory $vastuCategory)
    {
        $request->validate([
            'name'  => 'required|string|max:255|unique:vastu_categories,name,' . $vastuCategory->id,
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $data = ['name' => $request->name, 'slug' => Str::slug($request->name)];

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('vastu-categories', 'public');
        }

        $vastuCategory->update($data);
        return back()->with('success', 'Category updated successfully.');
    }

    public function destroy(VastuCategory $vastuCategory)
    {
        $vastuCategory->delete();
        return back()->with('success', 'Category deleted.');
    }
}
