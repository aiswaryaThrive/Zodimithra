<?php

namespace App\Http\Controllers;

use App\Models\WellbeingCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class WellbeingCategoryController extends Controller
{
    public function index()
    {
        $categories = WellbeingCategory::latest()->paginate(10);
        return view('admin.wellbeing_categories.index', compact('categories'));
    }

    public function create()
    {
        return view('admin.wellbeing_categories.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|unique:wellbeing_categories',
            'description' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'icon' => 'nullable|image|max:1024',
            'status' => 'boolean',
        ]);

        $data = $request->only('name', 'description', 'status');

        if ($request->filled('slug')) {
            $data['slug'] = Str::slug($request->slug);
        }

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('wellbeing/images', 'public');
        }

        if ($request->hasFile('icon')) {
            $data['icon'] = $request->file('icon')->store('wellbeing/icons', 'public');
        }

        WellbeingCategory::create($data);

        return redirect()->route('wellbeing-categories.index')->with('success', 'Wellbeing Category created successfully.');
    }

    public function edit(WellbeingCategory $wellbeingCategory)
    {
        return view('admin.wellbeing_categories.edit', compact('wellbeingCategory'));
    }

    public function update(Request $request, WellbeingCategory $wellbeingCategory)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|unique:wellbeing_categories,slug,' . $wellbeingCategory->id,
            'description' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'icon' => 'nullable|image|max:1024',
            'status' => 'boolean',
        ]);

        $data = $request->only('name', 'description', 'status');

        if ($request->filled('slug')) {
            $data['slug'] = Str::slug($request->slug);
        } else {
            $data['slug'] = Str::slug($request->name);
        }

        if ($request->hasFile('image')) {
            if ($wellbeingCategory->image) {
                Storage::disk('public')->delete($wellbeingCategory->image);
            }
            $data['image'] = $request->file('image')->store('wellbeing/images', 'public');
        }

        if ($request->hasFile('icon')) {
            if ($wellbeingCategory->icon) {
                Storage::disk('public')->delete($wellbeingCategory->icon);
            }
            $data['icon'] = $request->file('icon')->store('wellbeing/icons', 'public');
        }

        $wellbeingCategory->update($data);

        return redirect()->route('wellbeing-categories.index')->with('success', 'Wellbeing Category updated successfully.');
    }

    public function destroy(WellbeingCategory $wellbeingCategory)
    {
        if ($wellbeingCategory->image) {
            Storage::disk('public')->delete($wellbeingCategory->image);
        }
        if ($wellbeingCategory->icon) {
            Storage::disk('public')->delete($wellbeingCategory->icon);
        }
        $wellbeingCategory->delete();

        return redirect()->route('wellbeing-categories.index')->with('success', 'Wellbeing Category deleted successfully.');
    }
}
