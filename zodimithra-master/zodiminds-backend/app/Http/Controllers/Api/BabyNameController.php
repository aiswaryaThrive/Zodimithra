<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\BabyNameService;
use Illuminate\Support\Facades\App;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BabyNameController extends Controller
{
    private const SUPPORTED_LOCALES = ['en', 'hi', 'te', 'bn', 'ml', 'gu', 'ta'];

    public function __construct(private BabyNameService $service) {}

    public function generate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nakshatra'      => 'required|string',
            'gender'         => 'required|in:male,female',
            'rashi'          => 'required|string',
            'locale'         => 'nullable|string|in:en,hi,te,bn,ml,gu,ta',
            'fatherName'     => 'nullable|string',
            'motherName'     => 'nullable|string',
            'date'           => 'nullable|string',
            'time'           => 'nullable|string',
            'locationCoords' => 'nullable|string',
        ]);

        $locale = $this->resolveLocale($validated['locale'] ?? null);
        App::setLocale($locale);
        config(['app.locale' => $locale]);

        $names = $this->service->generate($validated['nakshatra'], $validated['gender'], $locale);

        return response()->json([
            'locale' => $locale,
            'names' => $names,
        ]);
    }

    private function resolveLocale(?string $locale): string
    {
        $locale = $locale ?: app()->getLocale();

        if (! in_array($locale, self::SUPPORTED_LOCALES, true)) {
            return 'en';
        }

        return $locale;
    }
}
