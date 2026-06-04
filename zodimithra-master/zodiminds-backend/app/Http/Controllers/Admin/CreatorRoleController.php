<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CreatorRole;
use Illuminate\Http\Request;

class CreatorRoleController extends Controller
{
    public function index()
    {
        $roles = CreatorRole::latest()->paginate(10);
        return view('admin.creator-roles.index', compact('roles'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:creator_available_roles,name|max:255',
        ]);

        CreatorRole::create($request->only('name'));
        return back()->with('success', 'Role added successfully');
    }

    public function update(Request $request, CreatorRole $creator_role)
    {
        $request->validate([
            'name' => 'required|max:255|unique:creator_available_roles,name,' . $creator_role->id,
        ]);

        $creator_role->update($request->only('name'));
        return back()->with('success', 'Role updated successfully');
    }

    public function destroy(CreatorRole $creator_role)
    {
        $creator_role->delete();
        return back()->with('success', 'Role deleted successfully');
    }
}
