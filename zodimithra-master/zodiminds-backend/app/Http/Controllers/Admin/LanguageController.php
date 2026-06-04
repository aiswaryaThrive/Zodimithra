<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Language;
use Illuminate\Http\Request;

class LanguageController extends Controller
{
    public function index()
    {
        $languages = Language::latest()->paginate(10);
        return view('admin.languages.index', compact('languages'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:languages,name|max:255',
        ]);

        Language::create($request->only('name'));
        return back()->with('success', 'Language added successfully');
    }

    public function update(Request $request, Language $language)
    {
        $request->validate([
            'name' => 'required|max:255|unique:languages,name,' . $language->id,
        ]);

        $language->update($request->only('name'));
        return back()->with('success', 'Language updated successfully');
    }

    public function destroy(Language $language)
    {
        $language->delete();
        return back()->with('success', 'Language deleted successfully');
    }
}
