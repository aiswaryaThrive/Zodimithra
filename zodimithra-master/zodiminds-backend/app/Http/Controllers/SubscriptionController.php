<?php

namespace App\Http\Controllers;

use App\Models\Plan;
use App\Models\Subscription;
use Illuminate\Http\Request;
use Yajra\DataTables\DataTables;

class SubscriptionController extends Controller
{




    public function getSubscriptions(Request $request)
    {
        if ($request->ajax()) {
            $subscriptions = Subscription::with(['user', 'plan'])->latest();

            return DataTables::of($subscriptions)
                ->addColumn('user', function ($sub) {
                    return '<div class="d-flex align-items-center">
                    <div class="avatar-sm bg-light-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                        <i data-feather="user" class="text-primary" width="16"></i>
                    </div>
                    <div>
                        <h6 class="mb-0 fw-semibold">' . e($sub->user->name) . '</h6>
                        <small class="text-muted">' . e($sub->user->email) . '</small>
                    </div>
                </div>';
                })
                ->addColumn('plan', fn($sub) => '<span class="badge bg-light text-dark fw-semibold">' . e($sub->plan->name) . '</span>')
                ->addColumn('start_date', fn($sub) => \Carbon\Carbon::parse($sub->start_date)->format('d M, Y H:i'))
                ->addColumn('end_date', fn($sub) => \Carbon\Carbon::parse($sub->end_date)->format('d M, Y H:i'))
                ->addColumn('status', function ($sub) {
                    if ($sub->status === 'active') {
                        return '<span class="badge bg-success rounded-pill"><i data-feather="check-circle" class="me-1" width="14"></i> Active</span>';
                    } elseif ($sub->status === 'expired') {
                        return '<span class="badge bg-secondary rounded-pill"><i data-feather="x-circle" class="me-1" width="14"></i> Expired</span>';
                    }
                    return '<span class="badge bg-warning text-dark rounded-pill"><i data-feather="clock" class="me-1" width="14"></i> Pending</span>';
                })
                ->addColumn('payment_id', fn($sub) => '<code class="bg-light px-2 py-1 rounded">' . e($sub->payment_id) . '</code>')
                ->addColumn('actions', function ($sub) {
                    $view = '<a href="' . route('subscriptions.show', $sub->id) . '" class="btn btn-sm btn-outline-primary rounded-start-pill" title="View Details"><i data-feather="eye" width="16"></i></a>';
                    $renew = '<button class="btn btn-sm btn-outline-warning rounded-0" title="Renew Subscription"><i data-feather="refresh-cw" width="16"></i></button>';
                    $delete = '<form action="' . route('subscriptions.destroy', $sub->id) . '" method="POST" style="display:inline-block;" onsubmit="return confirm(\'Are you sure?\')">'
                        . csrf_field()
                        . method_field('DELETE')
                        . '<button class="btn btn-sm btn-outline-danger rounded-end-pill" title="Cancel Subscription"><i data-feather="x" width="16"></i></button></form>';
                    return '<div class="btn-group" role="group">' . $view . $renew . $delete . '</div>';
                })
                ->rawColumns(['user', 'plan', 'status', 'payment_id', 'actions'])
                ->make(true);
        }

        $subscriptiondetails = Subscription::with(['user', 'plan'])->latest()->get();


        return view('admin.subscriptions.index', compact('subscriptiondetails'));
    }


    public function getSubscription($id)
    {
        $subscription = Subscription::with(['user', 'plan'])->findOrFail($id);
        return view('admin.subscriptions.show', compact('subscription'));
    }

    public function deleteSubscription(Request $request, $id)
    {
        info($id);
        $subscription = Subscription::findOrFail($id);
        $subscription->delete();
        return redirect()->route('subscriptions.index')->with('success', 'Subscription deleted successfully.');
    }



    public function getPlans()
    {
        $plans = Plan::all();
        return view('admin.plans.index', compact('plans'));
    }

    public function createPlan(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'duration_days' => 'required|integer|min:1',
            'articles_limit' => 'nullable|integer|min:0',
            'webinars_limit' => 'nullable|integer|min:0',
            'description' => 'nullable|string',
            'is_active' => 'required|boolean',
        ]);


        $data['user_id'] = $request->user()->id;

        Plan::create($data);
        return redirect()->route('plans.index')->with('success', 'Plan created successfully.');
    }



    public function updatePlan(Request $request, $id)
    {
        info($id);
        $plan = Plan::findOrFail($id);

        $data = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'duration_days' => 'required|integer|min:1',
            'articles_limit' => 'nullable|integer|min:0',
            'webinars_limit' => 'nullable|integer|min:0',
            'description' => 'nullable|string',
            'is_active' => 'required|boolean',
        ]);

        $plan->update($data);

        return redirect()->route('plans.index')->with('success', 'Plan updated successfully.');
    }


    public function deletePlan(Request $request, $id)
    {
        info($id);
        $plan = Plan::findOrFail($id);
        $plan->delete();

        return redirect()->route('plans.index')->with('success', 'Plan deleted successfully.');
    }
}
