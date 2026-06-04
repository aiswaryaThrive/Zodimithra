<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Tag; 
use Illuminate\Http\Request;

class TagController extends Controller
{

    public function index(Request $request)
    {
        $query = Tag::query();
    
        if ($request->has('search') && $request->search !== null) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('status', 'like', '%' . $request->search . '%');
        }
    
        $tags = $query->orderBy('id', 'desc')->paginate(10);
    
        return view('admin.misc.tags.index', compact('tags'));
    }
    

    public function store(Request $request)
    {
        $request->merge([
            'status' => $request->has('status') ? 'active' : 'inactive',
        ]);
    
        $request->validate([
            'name' => 'required|string|max:255|unique:tags,name',
            'status' => 'required|in:active,inactive',
        ]);
    
        Tag::create($request->only('name', 'status'));
    
        return redirect()->route('tags.index')->with('success', 'Tag created successfully.');
    }
    


    public function update(Request $request, $id)
    {
        $tag = Tag::find($id);
        $request->validate([
            'name' => 'required|string|max:255|unique:tags,name,' . $id,
            'status' => 'in:active,inactive',
        ]);

        $tag->update($request->all());
        return redirect()->route('tags.index')->with('success', 'Tag updated successfully.');
    }

    public function destroy($id)
    {
        $tag = Tag::find($id);
        $tag->delete();
        return redirect()->route('tags.index')->with('success', 'Tag deleted successfully.');
    }
}
