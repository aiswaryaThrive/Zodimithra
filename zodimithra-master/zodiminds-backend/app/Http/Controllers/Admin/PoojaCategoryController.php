<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PoojaCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PoojaCategoryController extends Controller
{
    public function index()
    {
        $categories = PoojaCategory::withCount('poojas')->orderBy('name')->paginate(20);
        return view('admin.pooja_categories.index', compact('categories'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'  => 'required|string|max:255|unique:pooja_categories,name',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $data = ['name' => $request->name, 'slug' => Str::slug($request->name)];

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('pooja-categories', 'public');
        }

        PoojaCategory::create($data);
        return back()->with('success', 'Category created successfully.');
    }

    public function update(Request $request, PoojaCategory $poojaCategory)
    {
        $request->validate([
            'name'  => 'required|string|max:255|unique:pooja_categories,name,' . $poojaCategory->id,
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $data = ['name' => $request->name, 'slug' => Str::slug($request->name)];

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('pooja-categories', 'public');
        }

        $poojaCategory->update($data);
        return back()->with('success', 'Category updated successfully.');
    }

    public function destroy(PoojaCategory $poojaCategory)
    {
        $poojaCategory->delete();
        return back()->with('success', 'Category deleted.');
    }
}
