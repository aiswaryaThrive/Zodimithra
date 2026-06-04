<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HealingSessionBooking;
use App\Models\NumerologyBooking;
use App\Models\PoojaBooking;
use App\Models\VastuBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class OrderController extends Controller
{
    private function mapStatus(string $status): string
    {
        return match ($status) {
            'confirmed', 'pending' => 'in_progress',
            'completed'            => 'completed',
            default                => 'cancelled',
        };
    }

    private function formatDate(mixed $date): string
    {
        return $date ? Carbon::parse($date)->format('d M Y') : '';
    }

    public function myOrders(Request $request)
    {
        $userId = $request->user()->id;

        $poojaBookings = PoojaBooking::with(['pooja', 'pandit'])
            ->where('user_id', $userId)
            ->get()
            ->map(fn($b) => [
                'id'            => (string) $b->id,
                'type'          => 'epooja',
                'status'        => $this->mapStatus($b->status),
                'title'         => $b->pooja?->name ?? 'E-Pooja Booking',
                'subtitle'      => $b->pooja?->temple_location ?? '',
                'price'         => (float) $b->amount,
                'image'         => $b->pooja?->image,
                'date'          => $this->formatDate($b->booking_date ?? $b->created_at),
                'booking_date'  => $b->booking_date?->toIso8601String(),
                'created_at'    => $b->created_at->toIso8601String(),
                'pandit_name'   => $b->pandit?->name,
            ]);

        $vastuBookings = VastuBooking::with(['vastu', 'pandit'])
            ->where('user_id', $userId)
            ->get()
            ->map(fn($b) => [
                'id'            => (string) $b->id,
                'type'          => 'vastu',
                'status'        => $this->mapStatus($b->status),
                'title'         => $b->vastu?->name ?? 'Vastu Consultation',
                'subtitle'      => $b->vastu?->duration ? $b->vastu->duration . ' min session' : '',
                'price'         => (float) $b->amount,
                'image'         => $b->vastu?->image,
                'date'          => $this->formatDate($b->booking_date ?? $b->created_at),
                'booking_date'  => $b->booking_date?->toIso8601String(),
                'created_at'    => $b->created_at->toIso8601String(),
                'pandit_name'   => $b->pandit?->name,
            ]);

        $healingBookings = HealingSessionBooking::with(['healingService', 'creator'])
            ->where('user_id', $userId)
            ->get()
            ->map(fn($b) => [
                'id'            => (string) $b->id,
                'type'          => 'healing',
                'status'        => $this->mapStatus($b->status),
                'title'         => $b->healingService?->name ?? 'Healing Session',
                'subtitle'      => $b->full_name ?? '',
                'price'         => (float) $b->amount,
                'image'         => $b->healingService?->image,
                'date'          => $this->formatDate($b->booking_date ?? $b->created_at),
                'booking_date'  => $b->booking_date?->toIso8601String(),
                'created_at'    => $b->created_at->toIso8601String(),
                'pandit_name'   => $b->creator?->name,
            ]);

        $numerologyBookings = NumerologyBooking::with(['service', 'expert'])
            ->where('user_id', $userId)
            ->get()
            ->map(fn($b) => [
                'id'            => (string) $b->id,
                'type'          => 'numerology',
                'status'        => $this->mapStatus($b->status),
                'title'         => $b->service?->name ?? 'Numerology Reading',
                'subtitle'      => $b->full_name ?? '',
                'price'         => (float) $b->amount,
                'image'         => $b->service?->image,
                'date'          => $this->formatDate($b->booking_date ?? $b->created_at),
                'booking_date'  => $b->booking_date?->toIso8601String(),
                'created_at'    => $b->created_at->toIso8601String(),
                'pandit_name'   => $b->expert?->name,
            ]);

        $all = $poojaBookings
            ->concat($vastuBookings)
            ->concat($healingBookings)
            ->concat($numerologyBookings)
            ->sortByDesc('created_at')
            ->values();

        return response()->json(['data' => $all]);
    }

    public function show(Request $request, string $type, string $id)
    {
        $userId = $request->user()->id;

        $booking = match ($type) {
            'epooja' => PoojaBooking::with(['pooja', 'pandit'])
                ->where('user_id', $userId)->findOrFail($id),
            'vastu' => VastuBooking::with(['vastu', 'pandit'])
                ->where('user_id', $userId)->findOrFail($id),
            'healing' => HealingSessionBooking::with(['healingService', 'creator'])
                ->where('user_id', $userId)->findOrFail($id),
            'numerology' => NumerologyBooking::with(['service', 'expert'])
                ->where('user_id', $userId)->findOrFail($id),
            default => abort(404),
        };

        $user = $request->user();

        $data = match ($type) {
            'epooja' => [
                'id'             => (string) $booking->id,
                'type'           => 'epooja',
                'status'         => $this->mapStatus($booking->status),
                'title'          => $booking->pooja?->name ?? 'E-Pooja Booking',
                'subtitle'       => $booking->pooja?->temple_location ?? '',
                'price'          => (float) $booking->amount,
                'image'          => $booking->pooja?->image,
                'date'           => $this->formatDate($booking->booking_date ?? $booking->created_at),
                'booking_date'   => $booking->booking_date?->toIso8601String(),
                'created_at'     => $booking->created_at->toIso8601String(),
                'temple_details' => $booking->pooja ? [
                    'name'          => $booking->pooja->name,
                    'location'      => $booking->pooja->temple_location ?? '',
                    'pandit_name'   => $booking->pandit?->name ?? '',
                    'pooja_date'    => $this->formatDate($booking->booking_date),
                ] : null,
                'booking_details' => [
                    'devotee'        => $user->name,
                    'booking_date'   => $this->formatDate($booking->created_at),
                    'order_id'       => str_pad($booking->id, 8, '0', STR_PAD_LEFT),
                    'amount_paid'    => (float) $booking->amount,
                    'payment_method' => 'Wallet',
                    'payment_status' => 'Confirmed',
                ],
            ],
            'vastu' => [
                'id'             => (string) $booking->id,
                'type'           => 'vastu',
                'status'         => $this->mapStatus($booking->status),
                'title'          => $booking->vastu?->name ?? 'Vastu Consultation',
                'subtitle'       => $booking->vastu?->duration ? $booking->vastu->duration . ' min session' : '',
                'price'          => (float) $booking->amount,
                'image'          => $booking->vastu?->image,
                'date'           => $this->formatDate($booking->booking_date ?? $booking->created_at),
                'booking_date'   => $booking->booking_date?->toIso8601String(),
                'created_at'     => $booking->created_at->toIso8601String(),
                'temple_details' => null,
                'booking_details' => [
                    'devotee'        => $user->name,
                    'booking_date'   => $this->formatDate($booking->created_at),
                    'order_id'       => str_pad($booking->id, 8, '0', STR_PAD_LEFT),
                    'amount_paid'    => (float) $booking->amount,
                    'payment_method' => 'Wallet',
                    'payment_status' => 'Confirmed',
                ],
            ],
            'healing' => [
                'id'             => (string) $booking->id,
                'type'           => 'healing',
                'status'         => $this->mapStatus($booking->status),
                'title'          => $booking->healingService?->name ?? 'Healing Session',
                'subtitle'       => $booking->full_name ?? '',
                'price'          => (float) $booking->amount,
                'image'          => $booking->healingService?->image,
                'date'           => $this->formatDate($booking->booking_date ?? $booking->created_at),
                'booking_date'   => $booking->booking_date?->toIso8601String(),
                'created_at'     => $booking->created_at->toIso8601String(),
                'temple_details' => null,
                'booking_details' => [
                    'devotee'        => $booking->full_name ?? $user->name,
                    'booking_date'   => $this->formatDate($booking->created_at),
                    'order_id'       => str_pad($booking->id, 8, '0', STR_PAD_LEFT),
                    'amount_paid'    => (float) $booking->amount,
                    'payment_method' => 'Wallet',
                    'payment_status' => 'Confirmed',
                ],
            ],
            'numerology' => [
                'id'             => (string) $booking->id,
                'type'           => 'numerology',
                'status'         => $this->mapStatus($booking->status),
                'title'          => $booking->service?->name ?? 'Numerology Reading',
                'subtitle'       => $booking->full_name ?? '',
                'price'          => (float) $booking->amount,
                'image'          => $booking->service?->image,
                'date'           => $this->formatDate($booking->booking_date ?? $booking->created_at),
                'booking_date'   => $booking->booking_date?->toIso8601String(),
                'created_at'     => $booking->created_at->toIso8601String(),
                'temple_details' => null,
                'booking_details' => [
                    'devotee'        => $booking->full_name ?? $user->name,
                    'booking_date'   => $this->formatDate($booking->created_at),
                    'order_id'       => str_pad($booking->id, 8, '0', STR_PAD_LEFT),
                    'amount_paid'    => (float) $booking->amount,
                    'payment_method' => 'Wallet',
                    'payment_status' => 'Confirmed',
                ],
            ],
        };

        return response()->json(['data' => $data]);
    }
}
