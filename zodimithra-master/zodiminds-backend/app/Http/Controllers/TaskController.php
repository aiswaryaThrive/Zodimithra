<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Yajra\DataTables\DataTables;

class TaskController extends Controller
{
    // List tasks

    public function index(Request $request)
    {
        if ($request->ajax()) {

            $tasks = Task::with(['customer.user', 'assignedBy'])->select('tasks.*');

            return DataTables::of($tasks)
                ->addColumn('customer', function ($task) {
                    return $task->customer?->user?->name ?? 'N/A';
                })
                ->addColumn('assigned_by', function ($task) {
                    return $task->assignedBy?->name ?? 'N/A';
                })
                ->addColumn('actions', function ($task) {
                    return '<a href="' . route('tasks.edit', [$task->id]) . '" class="btn btn-sm btn-primary"><i class="fas fa-edit"></i></a>
                        <button data-id="' . $task->id . '" class="btn btn-sm btn-danger delete-task"><i class="fas fa-trash"></i></button>';
                })
                ->rawColumns(['actions'])
                ->make(true);
        }

        return view('admin.task.index');
    }

    // Create task
    public function store(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
        ]);


        if ($user->hasRole('astrologer')) {
        }

        $validated['assigned_by'] = $user->id;

        return Task::create($validated);
    }

    // Update task
    public function update(Request $request, Task $task)
    {
        $user = Auth::user();

        if ($user->hasRole('admin') || $task->assigned_by == $user->id) {
            $task->update($request->only('title', 'description', 'status', 'due_date'));
            return $task;
        }

        return response()->json(['error' => 'Unauthorized'], 403);
    }

    // Delete task
    public function destroy(Task $task)
    {
        $user = Auth::user();

        if ($user->hasRole('admin') || $task->assigned_by == $user->id) {
            $task->delete();
            return response()->json(['message' => 'Deleted']);
        }

        return response()->json(['error' => 'Unauthorized'], 403);
    }
}
