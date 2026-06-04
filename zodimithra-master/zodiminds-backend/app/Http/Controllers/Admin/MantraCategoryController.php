<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MantraCategory;
use Illuminate\Http\Request;

class MantraCategoryController extends Controller
{
    public function index()
    {
        $categories = MantraCategory::latest()->paginate(10);
        return view('admin.mantra_categories.index', compact('categories'));
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|unique:mantra_categories,name']);
        MantraCategory::create($request->all());
        return back()->with('success', 'Category created successfully');
    }

    public function update(Request $request, MantraCategory $mantraCategory)
    {
        $request->validate(['name' => 'required|unique:mantra_categories,name,' . $mantraCategory->id]);
        $mantraCategory->update($request->all());
        return back()->with('success', 'Category updated successfully');
    }

    public function destroy(MantraCategory $mantraCategory)
    {
        $mantraCategory->delete();
        return back()->with('success', 'Category deleted successfully');
    }
}
