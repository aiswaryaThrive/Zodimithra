<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Yajra\DataTables\DataTables;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        if ($request->ajax()) {
            $customers = Customer::query()
                ->join('users', 'customers.user_id', '=', 'users.id')
                ->select([
                    'customers.id',
                    'customers.user_id',
                    'customers.gender',
                    'customers.date_of_birth',
                    'customers.birth_time',
                    'customers.marital_status',
                    'customers.created_at',
                    'users.name as user_name',
                    'users.phone as user_phone',
                ]);
    
            return DataTables::of($customers)
                ->addColumn('name', fn($row) => $row->user_name ?? '-')
                ->addColumn('phone', fn($row) => $row->user_phone ?? '-')
                ->addColumn('actions', function ($row) {
                    return '
                        <a href="'.route('customer.show', $row->id).'" class="btn btn-sm btn-info">
                            <i class="fas fa-eye"></i>
                        </a>
                        <a href="'.route('customer.edit', $row->id).'" class="btn btn-sm btn-primary">
                            <i class="fas fa-edit"></i>
                        </a>
                        <form action="'.route('customer.destroy', $row->id).'" method="POST" style="display:inline-block;">
                            '.csrf_field().'
                            '.method_field('DELETE').'
                            <button type="submit" class="btn btn-sm btn-danger" onclick="return confirm(\'Are you sure?\')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </form>
                    ';
                })
                ->rawColumns(['actions'])
                ->make(true);
        }
    
        return view('admin.users.customers.index');
    }
    
    public function show($id)
    {
        $customer = Customer::with('user.wallet')->findOrFail($id);
    
        $wallet = $customer->user->wallet;
        $transactions = $wallet ? $wallet->transactions()->latest()->get() : collect();
        $tasks = $customer->tasks()->with('assignedBy')->latest()->get();
        info($tasks);
        return view('admin.users.customers.show', compact('customer', 'transactions','tasks'));
    }
    
    
    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('admin.users.customers.create');
    }


    /**
     * Display the specified resource.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20|unique:users,phone',
            'gender' => 'nullable|in:male,female,other',
            'date_of_birth' => 'nullable|date',
            'birth_time' => 'nullable',
            'birth_place' => 'nullable|string|max:255',
            'marital_status' => 'nullable|in:single,married,divorced,widowed',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'palm_left' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'palm_right' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);
    
        // 1. Handle profile image
        $profileImage = null;
        if ($request->hasFile('image')) {
            $profileImage = $request->file('image')->store('users', 'public');
        }
    
        // 2. Create User
        $user = User::create([
            'name' => $request->name,
            'phone' => $request->phone,
            'password' => bcrypt('password123'),
            'image' => $profileImage,
        ]);
    
        // 3. Handle palm images
        $palmLeft = $request->hasFile('palm_left') ? $request->file('palm_left')->store('customers', 'public') : null;
        $palmRight = $request->hasFile('palm_right') ? $request->file('palm_right')->store('customers', 'public') : null;
    
        // 4. Create Customer
        Customer::create([
            'user_id' => $user->id,
            'gender' => $request->gender,
            'date_of_birth' => $request->date_of_birth,
            'birth_time' => $request->birth_time,
            'birth_place' => $request->birth_place,
            'marital_status' => $request->marital_status,
            'palm_left' => $palmLeft,
            'palm_right' => $palmRight,
        ]);
    
        return redirect()->route('customer.index')
                         ->with('success', 'Customer created successfully!');
    }
    

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        
    $customer = Customer::findOrFail($id);
    $users = User::all();
    return view('admin.users.customers.edit', compact('customer', 'users'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $customer = Customer::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20|unique:users,phone,' . $customer->user_id,
            'gender' => 'nullable|in:male,female,other',
            'date_of_birth' => 'nullable|date',
            'birth_time' => 'nullable',
            'birth_place' => 'nullable|string|max:255',
            'marital_status' => 'nullable|in:single,married,divorced,widowed',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'palm_left' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'palm_right' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $profileImage = $request->file('image')->store('users', 'public');
        
            // Delete old image if exists
            if ($customer->user->image && Storage::disk('public')->exists($customer->user->image)) {
                Storage::disk('public')->delete($customer->user->image);
            }
        
            // Update user image
            $customer->user->update(['image' => $profileImage]);
        }
        
        // Update name and phone in users table too
        $customer->user->update([
            'name' => $request->name,
            'phone' => $request->phone,
        ]);
        
        // 2. Handle left palm
        if ($request->hasFile('palm_left')) {
            $palmLeft = $request->file('palm_left')->store('customers', 'public');
            $customer->palm_left = $palmLeft;
        }

        // 3. Handle right palm
        if ($request->hasFile('palm_right')) {
            $palmRight = $request->file('palm_right')->store('customers', 'public');
            $customer->palm_right = $palmRight;
        }

        // 4. Update remaining fields
        $customer->update([
            'name' => $request->name,
            'phone' => $request->phone,
            'gender' => $request->gender,
            'date_of_birth' => $request->date_of_birth,
            'birth_time' => $request->birth_time,
            'birth_place' => $request->birth_place,
            'marital_status' => $request->marital_status,
        ]);

        return redirect()->route('customer.index')
                        ->with('success', 'Customer updated successfully!');
    }


    public function addBalance(Request $request, $id)
{
    $request->validate([
        'amount' => 'required|numeric|min:1',
        'notes' => 'nullable|string|max:255',
    ]);

    $customer = Customer::findOrFail($id);
    $wallet = $customer->user->wallet ?? $customer->user->wallet()->create([
        'name' => 'Main Wallet',
        'slug' => 'main',
    ]);

    $wallet->deposit($request->amount, [
        'description' => $request->notes ?? 'Deposit'
    ]);

    return redirect()->route('customer.show', $id)
                     ->with('success', 'Amount deposited successfully!');
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
