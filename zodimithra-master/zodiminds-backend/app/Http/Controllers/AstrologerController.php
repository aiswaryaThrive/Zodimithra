<?php

namespace App\Http\Controllers;

use App\Models\Astrologer;
use App\Models\LiveSession;
use App\Models\Payout;
use App\Models\Plan;
use App\Models\Specialization;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Yajra\DataTables\DataTables;

class AstrologerController extends Controller
{

    public function index(Request $request)
    {
        if ($request->ajax()) {
            $query = Astrologer::with('user')
                ->select(['id', 'user_id', 'bio', 'experience', 'verified', 'rating', 'availability_status', 'total_sessions', 'price_per_minute', 'created_at']);

            if ($request->availability_status) {
                $query->where('availability_status', $request->availability_status);
            }

            if ($request->verified !== null && $request->verified !== '') {
                $query->where('verified', $request->verified);
            }

            return DataTables::of($query)
                ->addColumn('name', function ($astrologer) {
                    return $astrologer->user->name ?? '-';
                })
                ->addColumn('phone', function ($astrologer) {
                    return $astrologer->user->phone ?? '-';
                })
                ->editColumn('availability_status', function ($astrologer) {
                    return ucfirst($astrologer->availability_status);
                })
                ->editColumn('verified', function ($astrologer) {
                    return $astrologer->verified ? 'Yes' : 'No';
                })
                ->addColumn('actions', function ($astrologer) {
                    return '
                        <a href="' . route('astrologer.show', $astrologer->id) . '" class="btn btn-sm btn-info">
                            <i class="fas fa-eye"></i>
                        </a>
                        <a href="' . route('astrologer.edit', $astrologer->id) . '" class="btn btn-sm btn-primary">
                            <i class="fas fa-edit"></i>
                        </a>
                        <form action="' . route('astrologer.destroy', $astrologer->id) . '" method="POST" style="display:inline-block;">
                            ' . csrf_field() . '
                            ' . method_field('DELETE') . '
                            <button type="submit" class="btn btn-sm btn-danger" onclick="return confirm(\'Are you sure?\')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </form>
                    ';
                })

                ->filterColumn('name', function ($query, $keyword) {
                    $query->whereHas('user', function ($q) use ($keyword) {
                        $q->where('name', 'like', "%{$keyword}%");
                    });
                })
                ->filterColumn('phone', function ($query, $keyword) {
                    $query->whereHas('user', function ($q) use ($keyword) {
                        $q->where('phone', 'like', "%{$keyword}%");
                    });
                })

                ->rawColumns(['actions'])
                ->make(true);
        }

        return view('admin.users.astrologers.index');
    }



    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $specializations = Specialization::all();
        return view('admin.users.astrologers.create', compact('specializations'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20|unique:users,phone',
            'experience' => 'nullable|string|max:255',
            'rating' => 'nullable|numeric|min:0|max:5',
            'price_per_minute' => 'nullable|numeric|min:0',
            'total_sessions' => 'nullable|integer|min:0',
            'verified' => 'required|boolean',
            'specialization' => 'required|array|min:1',
            'availability_status' => 'required|in:online,offline,busy',
            'bio' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        try {
            DB::beginTransaction();

            // 1. Handle image upload
            $imagePath = null;
            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('users', 'public');
            }

            // 2. Create User
            $user = User::create([
                'name' => $request->name,
                'phone' => $request->phone,
                'password' => bcrypt('password123'),
                'image' => $imagePath,
            ]);

            $user->assignRole('Astrologer');

            // 3. Create Astrologer
            $astrologer = Astrologer::create([
                'user_id' => $user->id,
                'bio' => $request->bio,
                'experience' => $request->experience,
                'verified' => $request->verified,
                'rating' => $request->rating ?? 0,
                'availability_status' => $request->availability_status,
                'total_sessions' => $request->total_sessions ?? 0,
                'price_per_minute' => $request->price_per_minute ?? 0,
            ]);

            if ($request->has('specialization')) {
                $astrologer->specializations()->attach($request->specialization);
            }

            // 4. Create Creator Record mapping to Astrologer
            \App\Models\Creator::create([
                'name' => $astrologer->user->name,
                'type' => 'astrologer',
                'astrologer_id' => $astrologer->id,
            ]);

            DB::commit();

            return redirect()->route('astrologer.index')
                ->with('success', 'Astrologer created successfully!');
        } catch (\Exception $e) {
            DB::rollBack();

            return redirect()->back()
                ->withInput($request->input())
                ->withErrors(['error' => $e->getMessage()]);
        }
    }


    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $astrologer = Astrologer::with('user')->findOrFail($id);
        $sessions = LiveSession::where('created_by', $astrologer->user_id)
            ->orderBy('scheduled_at', 'desc')
            ->get();

        $plans = Plan::where('user_id', $astrologer->user_id)->get();

        $payments = Payout::with(['astrologer.user', 'customer'])
            ->where('astrologer_id', $astrologer->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return view('admin.users.astrologers.show', compact('astrologer', 'sessions', 'plans', 'payments'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $astrologer = Astrologer::findOrFail($id);
        $users = User::all();
        $specializations = Specialization::all();
        return view('admin.users.astrologers.edit', compact('astrologer', 'users', 'specializations'));
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'experience' => 'nullable|string|max:255',
            'rating' => 'nullable|numeric|min:0|max:5',
            'price_per_minute' => 'nullable|numeric|min:0',
            'total_sessions' => 'nullable|integer|min:0',
            'verified' => 'required|boolean',
            'availability_status' => 'required|in:online,offline,busy',
            'bio' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'commission_rate' => 'nullable|numeric|min:0|max:100',
        ]);

        $astrologer = Astrologer::findOrFail($id);

        $userData = ['name' => $request->name];

        if ($request->hasFile('image')) {


            if ($astrologer->user->image && Storage::disk('public')->exists($astrologer->user->image)) {
                Storage::disk('public')->delete($astrologer->user->image);
            }
            $userData['image'] = $request->file('image')->store('users', 'public');
        }

        $astrologer->user->update($userData);
        $astrologer->specializations()->sync($request->specialization ?? []);

        $astrologer->update($request->only([
            'bio',
            'experience',
            'verified',
            'rating',
            'availability_status',
            'total_sessions',
            'price_per_minute',
            'commission_rate',
        ]));

        return redirect()->route('astrologer.index')
            ->with('success', 'Astrologer updated successfully!');
    }



    public function destroy($id)
    {
        try {
            $astrologer = Astrologer::findOrFail($id);
            $astrologer->delete();

            return redirect()->route('astrologer.index')
                ->with('success', 'Astrologer deleted successfully!');
        } catch (\Exception $e) {
            return redirect()->route('astrologer.index')
                ->with('error', 'Something went wrong while deleting astrologer.');
        }
    }



    public function updateSpecializations(Request $request, $id)
    {
        $request->validate([
            'specializations' => 'required|array',
            'specializations.*' => 'exists:specializations,id',
        ]);

        $astrologer = Astrologer::findOrFail($id);
        $astrologer->specializations()->sync($request->specializations);

        return redirect()->route('astrologer.edit', $id)
            ->with('success', 'Specializations updated successfully!');
    }

    public function getSpecs(Request $request)
    {

        $query = Specialization::query();

        if ($request->has('search') && $request->search !== null) {
            $query->where('name', 'like', '%' . $request->search . '%')
                ->orWhere('description', 'like', '%' . $request->search . '%');
        }

        $specializations = $query->orderBy('id', 'desc')->paginate(10);

        return view('admin.misc.specialisation.index', compact('specializations'));

    }

    public function createSpec(Request $request)
    {
        info($request->all());
        $request->validate([
            'name' => 'required|string|max:255|unique:specializations,name',
            'description' => 'nullable|string|max:255',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $data = $request->only('name', 'description');

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('specializations', 'public');
        }

        Specialization::create($data);

        return redirect()->route('spec.index')->with('success', 'Specialization created successfully.');
    }

    public function updateSpec(Request $request, $id)
    {
        info($request->all());
        $request->validate([
            'name' => 'required|string|max:255|unique:specializations,name,' . $id,
            'description' => 'nullable|string|max:255',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $specialization = Specialization::findOrFail($id);
        $data = $request->only('name', 'description');

        if ($request->hasFile('image')) {
            if ($specialization->image && Storage::disk('public')->exists($specialization->image)) {
                Storage::disk('public')->delete($specialization->image);
            }
            $data['image'] = $request->file('image')->store('specializations', 'public');
        }

        $specialization->update($data);

        return redirect()->route('spec.index')->with('success', 'Specialization updated successfully.');
    }


    public function deleteSpecs($id)
    {
        $specialisation = Specialization::find($id);
        $specialisation->delete();
        return redirect()->route('spec.index')->with('success', 'Spec deleted successfully.');

    }
}