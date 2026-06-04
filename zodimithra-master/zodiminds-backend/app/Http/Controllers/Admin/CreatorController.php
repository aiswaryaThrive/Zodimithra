<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Creator;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CreatorController extends Controller
{
    public function index()
    {
        $creators = Creator::with(['roles', 'services', 'sessionPricing'])->latest()->paginate(10);
        $availableRoles = \App\Models\CreatorRole::orderBy('name')->get();
        $healingServices = \App\Models\HealingService::orderBy('name')->get();
        $languages = \App\Models\Language::orderBy('name')->get();
        return view('admin.creators.index', compact('creators', 'availableRoles', 'healingServices', 'languages'));
    }

    public function store(Request $request)
    {
        $isHealer = \App\Models\CreatorRole::whereIn('id', $request->input('role_ids', []))
            ->where('name', 'Healer')->exists();

        $request->validate([
            'name' => 'required|unique:creators,name',
            'speciality' => 'nullable|string',
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
            'cover_image' => 'required|image|mimes:jpeg,png,jpg,webp|max:3072',
            'role_ids' => 'nullable|array',
            'role_ids.*' => 'exists:creator_available_roles,id',
            'service_ids' => [
                'nullable',
                'array',
                \Illuminate\Validation\Rule::requiredIf($isHealer),
            ],
            'service_ids.*' => 'exists:healing_services,id',
            'session_price' => [
                \Illuminate\Validation\Rule::requiredIf($isHealer),
                'nullable',
                'numeric',
                'min:0',
            ],
        ]);

        $data = $request->except(['image', 'cover_image', 'role_ids', 'service_ids', 'language_ids', 'session_price', 'role']);
        $data['name'] = Str::lower(trim(preg_replace('/\s+/', ' ', $request->input('name'))));
        $data['type'] = 'external';
        $data['created_by'] = 'admin';

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('creators', 'public');
        }

        if ($request->hasFile('cover_image')) {
            $data['cover_image'] = $request->file('cover_image')->store('creators/covers', 'public');
        }

        $creator = Creator::create($data);

        if ($request->has('role_ids')) {
            $creator->roles()->sync($request->input('role_ids'));
        }

        if ($request->has('service_ids')) {
            $creator->services()->sync($request->input('service_ids'));
        }

        if ($request->has('language_ids')) {
            $creator->languages()->sync($request->input('language_ids'));
        }

        if ($isHealer && $request->filled('session_price')) {
            $creator->sessionPricing()->create(['price' => $request->input('session_price')]);
        }

        return back()->with('success', 'Creator created successfully');
    }

    public function update(Request $request, Creator $creator)
    {
        $isHealer = \App\Models\CreatorRole::whereIn('id', $request->input('role_ids', []))
            ->where('name', 'Healer')->exists();

        $request->validate([
            'name' => 'required|unique:creators,name,' . $creator->id,
            'speciality' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'cover_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072',
            'role_ids' => 'nullable|array',
            'role_ids.*' => 'exists:creator_available_roles,id',
            'service_ids' => [
                'nullable',
                'array',
                \Illuminate\Validation\Rule::requiredIf($isHealer),
            ],
            'service_ids.*' => 'exists:healing_services,id',
            'session_price' => [
                \Illuminate\Validation\Rule::requiredIf($isHealer),
                'nullable',
                'numeric',
                'min:0',
            ],
        ]);

        $data = $request->except(['image', 'cover_image', 'role_ids', 'service_ids', 'language_ids', 'session_price', 'role']);
        $data['name'] = Str::lower(trim(preg_replace('/\s+/', ' ', $request->input('name'))));

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('creators', 'public');
        }

        if ($request->hasFile('cover_image')) {
            $data['cover_image'] = $request->file('cover_image')->store('creators/covers', 'public');
        }

        $creator->update($data);

        if ($request->has('role_ids')) {
            $creator->roles()->sync($request->input('role_ids'));
        }

        if ($request->has('service_ids')) {
            $creator->services()->sync($request->input('service_ids'));
        }

        if ($request->has('language_ids')) {
            $creator->languages()->sync($request->input('language_ids'));
        }

        if ($isHealer && $request->filled('session_price')) {
            $creator->sessionPricing()->updateOrCreate(
                ['creator_id' => $creator->id],
                ['price' => $request->input('session_price')]
            );
        } elseif (!$isHealer) {
            $creator->sessionPricing()->delete();
        }

        return back()->with('success', 'Creator updated successfully');
    }

    public function destroy(Creator $creator)
    {
        $creator->delete();
        return back()->with('success', 'Creator deleted successfully');
    }
}
