<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VastuRule;
use Illuminate\Http\Request;

class VastuRuleController extends Controller
{
    public function index()
    {
        $rules = VastuRule::latest()->paginate(15);
        return view('admin.vastu_rules.index', compact('rules'));
    }

    public function create()
    {
        return view('admin.vastu_rules.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'room_type' => 'required|string|max:255',
            'direction' => 'required|string|max:10',
            'min_degree' => 'required|numeric',
            'max_degree' => 'required|numeric',
            'type' => 'required|in:auspicious,neutral,avoid',
            'message' => 'nullable|string',
            'tip' => 'nullable|string',
        ]);

        VastuRule::create($validated);

        return redirect()->route('admin.vastu-rules.index')->with('success', 'Vastu Rule created successfully.');
    }

    public function edit(VastuRule $vastuRule)
    {
        return view('admin.vastu_rules.edit', compact('vastuRule'));
    }

    public function update(Request $request, VastuRule $vastuRule)
    {
        $validated = $request->validate([
            'room_type' => 'required|string|max:255',
            'direction' => 'required|string|max:10',
            'min_degree' => 'required|numeric',
            'max_degree' => 'required|numeric',
            'type' => 'required|in:auspicious,neutral,avoid',
            'message' => 'nullable|string',
            'tip' => 'nullable|string',
        ]);

        $vastuRule->update($validated);

        return redirect()->route('admin.vastu-rules.index')->with('success', 'Vastu Rule updated successfully.');
    }

    public function destroy(VastuRule $vastuRule)
    {
        $vastuRule->delete();
        return redirect()->route('admin.vastu-rules.index')->with('success', 'Vastu Rule deleted successfully.');
    }
}
