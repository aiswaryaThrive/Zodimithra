<?php

namespace App\Services;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Cache;

class VedikaLocalizationService
{
    private bool $fallbackUsed = false;

    public function resolveLocale(Request $request): string
    {
        $candidate = $request->input('app_language')
            ?? $request->input('lang')
            ?? $request->input('locale')
            ?? $request->header('Accept-Language')
            ?? config('app.locale', 'en');

        return $this->normalizeLocale($candidate);
    }

    public function applyLocale(Request $request): string
    {
        $locale = $this->resolveLocale($request);
        App::setLocale($locale);
        config(['app.locale' => $locale]);

        return $locale;
    }

    public function decoratePayload(Request $request, string $locale): array
    {
        $payload = $request->isMethod('GET') ? $request->query() : $request->all();

        unset($payload['app_language'], $payload['locale']);

        $payload['lang'] = $locale;
        $payload['language'] = $locale;

        return $payload;
    }

    public function decorateHeaders(string $locale): array
    {
        return [
            'Accept' => 'application/json',
            'Accept-Language' => $locale,
        ];
    }

    public function cacheKey(string $prefix, string $method, string $path, array $payload, string $locale): string
    {
        $payload['__locale'] = $locale;
        ksort($payload);

        return sprintf(
            '%s:v2:%s:%s:%s',
            $prefix,
            strtoupper($method),
            $path,
            md5(json_encode($payload))
        );
    }

    public function localizeJsonBody(string $body, string $locale): array
    {
        $result = [
            'body' => $body,
            'translated' => false,
            'parsed_json' => false,
        ];

        if ($locale === 'en' || !in_array($locale, config('vedika.supported_locales', ['en']), true)) {
            return $result;
        }

        $decoded = json_decode($body, true);
        if (!is_array($decoded) || json_last_error() !== JSON_ERROR_NONE) {
            return $result;
        }

        $result['parsed_json'] = true;
        $localized = $this->localizeValue($decoded, $locale);

        if ($localized !== $decoded) {
            $result['translated'] = true;
        }

        $encoded = json_encode($localized, JSON_UNESCAPED_UNICODE);
        if (is_string($encoded) && $encoded !== '') {
            $result['body'] = $encoded;
        }

        return $result;
    }

    public function fallbackUsed(): bool
    {
        return $this->fallbackUsed;
    }

    private function normalizeLocale(mixed $candidate): string
    {
        $candidate = strtolower(trim((string) $candidate));

        if ($candidate === '') {
            return config('app.locale', 'en');
        }

        if (str_contains($candidate, ',')) {
            $candidate = explode(',', $candidate)[0];
        }

        $candidate = explode(';', $candidate)[0];
        $candidate = str_replace('_', '-', $candidate);
        $candidate = explode('-', $candidate)[0];

        $aliases = config('vedika.locale_aliases', []);
        $candidate = $aliases[$candidate] ?? $candidate;

        $supported = config('vedika.supported_locales', ['en']);

        return in_array($candidate, $supported, true) ? $candidate : 'en';
    }

    private function localizeValue(mixed $value, string $locale, string $path = ''): mixed
    {
        if (is_string($value)) {
            return $this->shouldTranslate($path, $value)
                ? $this->translateText($value, $locale, $path)
                : $value;
        }

        if (!is_array($value)) {
            return $value;
        }

        $localized = [];
        foreach ($value as $key => $item) {
            $childPath = $path === '' ? (string) $key : $path . '.' . $key;
            $localized[$key] = $this->localizeValue($item, $locale, $childPath);
        }

        return $localized;
    }

    private function shouldTranslate(string $path, string $value): bool
    {
        $segments = $path === '' ? [] : explode('.', $path);
        $field = strtolower((string) ($segments ? end($segments) : ''));

        if ($field === '') {
            return true;
        }

        $trimmed = trim($value);
        if ($trimmed === '') {
            return false;
        }

        if (preg_match('/^(https?:\/\/|www\.)/i', $trimmed)) {
            return false;
        }

        if (preg_match('/^\d+(\.\d+)?$/', $trimmed)) {
            return false;
        }

        if ($this->containsLocaleScript($trimmed, config('app.locale', 'en'))) {
            return false;
        }

        $whitelisted = in_array($field, config('vedika.translatable_fields', []), true);
        $sentenceLike = mb_strlen($trimmed) >= 24 || preg_match('/[.?!\n]/u', $trimmed) === 1;

        return $whitelisted || $sentenceLike;
    }

    private function translateText(string $text, string $locale, string $context = ''): string
    {
        $cacheKey = 'vedika_translation:' . $locale . ':' . md5($text);

        $cached = Cache::get($cacheKey);
        if (is_string($cached) && $cached !== '') {
            return $cached;
        }

        $languageName = config('vedika.locale_names.' . $locale, $locale);
        $jsonSchema = [
            'type' => 'object',
            'properties' => [
                'translated' => ['type' => 'string'],
            ],
            'required' => ['translated'],
            'additionalProperties' => false,
        ];

        $command = sprintf(
            'Translate the supplied astrology text into %s. Preserve Sanskrit astrological terms, proper nouns, numbers, dates, and the original response meaning. Return only the translated text in JSON.',
            $languageName
        );

        $response = AiHelperService::callAiApi($jsonSchema, $command, [
            'text' => $text,
            'target_language' => $languageName,
            'context' => $context,
        ]);

        if (($response['success'] ?? false) === true) {
            $translated = data_get($response, 'data.translated');
            if (is_string($translated) && trim($translated) !== '') {
                Cache::put($cacheKey, $translated, now()->addDays(30));
                return $translated;
            }
        }

        $this->fallbackUsed = true;

        return $text;
    }

    private function containsLocaleScript(string $text, string $locale): bool
    {
        return match ($locale) {
            'ml' => preg_match('/[\x{0D00}-\x{0D7F}]/u', $text) === 1,
            'ta' => preg_match('/[\x{0B80}-\x{0BFF}]/u', $text) === 1,
            'hi' => preg_match('/[\x{0900}-\x{097F}]/u', $text) === 1,
            'bn' => preg_match('/[\x{0980}-\x{09FF}]/u', $text) === 1,
            'gu' => preg_match('/[\x{0A80}-\x{0AFF}]/u', $text) === 1,
            'te' => preg_match('/[\x{0C00}-\x{0C7F}]/u', $text) === 1,
            default => false,
        };
    }
}
