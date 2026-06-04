<?php

namespace App\Http\Controllers;

use App\Models\Payout;
use Illuminate\Http\Request;
use Yajra\DataTables\DataTables;

class PayoutController extends Controller
{



    public function showPayment($id)
    {
        $payment = Payout::with('astrologer.user')->findOrFail($id);
        return response()->json([
            'id' => $payment->id,
            'astrologer_name' => $payment->astrologer->user->name ?? 'N/A',
            'gross_amount' => number_format($payment->gross_amount, 2),
            'platform_fee' => $payment->platform_fee,
            'commission_rate' => $payment->astrologer->commission_rate ?? 0,
            'net_amount' => number_format($payment->net_amount, 2),
            'status' => ucfirst($payment->status),
            'created_at' => $payment->created_at->format('M d, Y h:i A'),
        ]);
    }

    
    public function index()
    {
        return view('admin.payout.index');
    }

    public function show()
    {
        $payments = Payout::with('astrologer')->get();

        $totals = [
            'paid' => $payments->where('status', 'paid')->sum('net_amount'),
            'pending' => $payments->where('status', 'pending')->sum('net_amount'),
            'total' => $payments->sum('net_amount'),
            'commission' => $payments->sum(function ($payout) {
             return ($payout->gross_amount * ($payout->astrologer->commission_rate ?? 0)) / 100;
             }),
        ];
        
        return view('admin.users.astrologers.show', compact('totals'));
    }
    

    public function getPayouts(Request $request)
    {
        $payouts = Payout::with('astrologer')->latest();

        return DataTables::of($payouts)
            ->addIndexColumn()
            ->addColumn('astrologer', function ($payout) {
                return $payout->astrologer->user->name ?? '-';
            })
            ->addColumn('gross_amount', function ($payout) {
                return number_format($payout->gross_amount, 2);
            })
            ->addColumn('platform_fee', function ($payout) {
                return number_format($payout->platform_fee, 2);
            })
            ->addColumn('net_amount', function ($payout) {
                return number_format($payout->net_amount, 2);
            })
            ->addColumn('status', function ($payout) {
                $badgeColors = [
                    'pending' => 'bg-warning',
                    'processing' => 'bg-info',
                    'paid' => 'bg-success',
                    'failed' => 'bg-danger',
                ];
                $colorClass = $badgeColors[$payout->status] ?? 'bg-secondary';
                return '<span class="badge ' . $colorClass . ' text-dark">' . ucfirst($payout->status) . '</span>';
            })

            ->addColumn('payment_method', function ($payout) {
                return $payout->payment_method ?? '-';
            })
            ->addColumn('transaction_id', function ($payout) {
                return $payout->transaction_id ?? '-';
            })
            ->addColumn('paid_at', function ($payout) {
                return $payout->paid_at ? $payout->paid_at->format('d-m-Y H:i') : '-';
            })
            ->addColumn('actions', function ($payout) {
                if ($payout->status == 'pending') {
                    return '<button class="btn btn-sm btn-primary update-payout" data-id="' . $payout->id . '">Update</button>';
                }
                return '-';
            })

            ->rawColumns(['status', 'actions'])
            ->make(true);
    }

    public function getPayments(Request $request)
    {
        if ($request->ajax()) {
            $payments = Payout::with('astrologer')->select('payouts.*');

            return DataTables::of($payments)
                ->addColumn('payment_id', fn($row) => '#' . $row->id)
                ->addColumn('amount', fn($row) => '₹' . number_format($row->gross_amount, 2))
                ->addColumn('commission', fn($row) => '₹' . $row->platform_fee . '<br><small>(' . $row->astrologer->commission_rate . '%)</small>')
                ->editColumn('net_amount', fn($row) => '₹' . $row->net_amount)
                ->editColumn('status', fn($row) => $row->status == 'paid'
                    ? '<span class="badge bg-success">Paid</span>'
                    : '<span class="badge bg-warning text-dark">Pending</span>')
                ->addColumn('date', fn($row) => $row->created_at->format('M d, Y h:i A'))
                ->addColumn('actions', function ($row) {
                    $viewBtn = '<button class="btn btn-outline-primary btn-sm view-payment" data-id="' . $row->id . '">
                <i data-feather="eye" style="width: 12px; height: 12px;"></i>
            </button>';


                    $markPaidBtn = $row->status == 'pending'
                        ? '<button class="btn btn-outline-success btn-sm" onclick="markAsPaid(' . $row->id . ')">
              <i data-feather="check" style="width: 12px; height: 12px;"></i>
           </button>'
                        : '';

                    return '<div class="btn-group">' . $viewBtn . $markPaidBtn . '</div>';
                })
                ->rawColumns(['commission', 'status', 'actions'])
                ->make(true);
        }
    }

   
    public function updatePayout(Request $request)
    {
        $request->validate([
            'payout_id' => 'required|exists:payouts,id',
            'payment_method' => 'required|string|max:255',
            'transaction_id' => 'required|string|max:255',
            'status' => 'required|in:pending,processing,paid,failed',
            'receipt' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
            'comment' => 'nullable|string',
            'paid_at' => 'required|date',
        ]);

        $payout = Payout::findOrFail($request->payout_id);

        if ($request->hasFile('receipt')) {
            $path = $request->file('receipt')->store('payout_receipts', 'public');
            $payout->receipt = $path;
        }

        $payout->payment_method = $request->payment_method;
        $payout->transaction_id = $request->transaction_id;
        $payout->status = $request->status;
        $payout->comment = $request->comment;
        $payout->paid_at = $request->paid_at;
        $payout->save();

        return response()->json(['message' => 'Payout updated successfully.']);
    }

    public function markAsPaid($id)
    {
        $payout = Payout::findOrFail($id);

        if ($payout->status === 'paid') {
            return response()->json([
                'success' => false,
                'message' => 'Payment is already marked as paid.'
            ]);
        }

        $payout->status = 'paid';
        $payout->paid_at = now(); 
        $payout->save();

        return response()->json([
            'success' => true,
            'message' => 'Payment marked as paid successfully.'
        ]);
    }
}
