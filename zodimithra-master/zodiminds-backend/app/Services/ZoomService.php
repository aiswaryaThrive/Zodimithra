<?php

namespace App\Services;

use Carbon\Carbon;
use DateTimeImmutable;
use DateTimeInterface;
use Firebase\JWT\JWT;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ZoomService
{

    public function createMeeting(
        string $topic,
        DateTimeInterface $startTime,
        int $duration,
        string $timezone = 'Asia/Calcutta',
        bool $defaultPassword = true,
        string $password = null,
        int $type = 2,
        array $trackingFields = []
    ): array {
        // 1) grab a fresh access token
        $tokenData = $this->generateAccessToken();
        $accessToken = $tokenData['access_token'] ?? null;

        if (!$accessToken) {
            throw new \Exception('No access token returned for Zoom meeting creation.');
        }


        // 2) build the request payload
        $payload = [
            'topic' => $topic,
            'agenda' => $topic,
            'type' => $type,
            'start_time' => $startTime->format(DateTimeInterface::ATOM), // ISO 8601 format

            'timezone' => $timezone,
            'duration' => $duration,
            'default_password' => $defaultPassword,
            'settings' => [
                'join_before_host' => true,
                'waiting_room' => false,
                'host_video' => true,
                'participant_video' => true,
                'approval_type' => 2,
            ],
        ];

        if (!$defaultPassword && $password) {
            $payload['password'] = $password;
        }

        if (!empty($trackingFields)) {
            $payload['tracking_fields'] = $trackingFields;
        }

        // 3) fire the API request
        $response = Http::withToken($accessToken)
            ->post('https://api.zoom.us/v2/users/me/meetings', $payload);

        if ($response->successful()) {
            info($response->json());
            return $response->json();
        }

        // 4) on error, log and bubble up
        Log::error('Zoom createMeeting failed', [
            'status' => $response->status(),
            'payload' => $payload,
            'body' => $response->body(),
        ]);

        throw new \Exception('Unable to create Zoom meeting (status ' . $response->status() . ').');
    }


    /**
     * Generate a Zoom access token using the Account Credentials grant.
     *
     * @return array
     *
     * @throws \Exception if the request fails
     */
    public function generateAccessToken(): array
    {
        $clientId = config('services.zoom.client_id');
        $clientSecret = config('services.zoom.client_secret');
        $accountId = config('services.zoom.account_id');


        $response = Http::withBasicAuth($clientId, $clientSecret)
            ->asForm()
            ->post('https://zoom.us/oauth/token', [
                'grant_type' => 'account_credentials',
                'account_id' => $accountId,
            ]);

        if ($response->successful()) {
            info($response->json());
            return $response->json();
        }

        // Log the error for debugging
        Log::error('Zoom token request failed', [
            'status' => $response->status(),
            'body' => $response->body(),
        ]);

        throw new \Exception('Unable to obtain Zoom access token.');
    }



    /**
     * Generate a Meeting SDK JWT signature.
     *
     * @param  int    $meetingNumber   Zoom Meeting ID
     * @param  int    $role            0 = attendee, 1 = host
     * @param  int    $expirationSecs  Seconds before token expires (min 1800, max 172800)
     * @param  int    $videoMode       0 = off, 1 = on
     * @return array  ['signature'=>string, 'sdkKey'=>string]
     */
    public function generateSignature(
        int $meetingNumber,
        int $role,
        int $expirationSecs = 3600,
        int $videoMode = 0
    ): array {
        // enforce limits
        $expirationSecs = max(1800, min(172800, $expirationSecs));
        $videoMode = in_array($videoMode, [0, 1]) ? $videoMode : 0;
        $role = in_array($role, [0, 1]) ? $role : 0;

        $sdkKey = 'K5zLZBETSPqRwOC4ePbQWA';
        $sdkSecret = '6q1CnU6YWvfqlIu0833QouiaTPUOswAW';

        $now = new DateTimeImmutable();
        $iat = $now->getTimestamp() - 30;
        $exp = $iat + $expirationSecs;
        $tokenExp = $exp;

        $payload = [
            'appKey' => $sdkKey,
            'sdkKey' => $sdkKey,
            'mn' => $meetingNumber,
            'role' => $role,
            'iat' => $iat,
            'exp' => $exp,
            'tokenExp' => $tokenExp,
            'video_webrtc_mode' => $videoMode,
        ];

        $header = ['alg' => 'HS256', 'typ' => 'JWT'];

        $jwt = JWT::encode($payload, $sdkSecret, 'HS256', null, $header);

        return [
            'signature' => $jwt,
            'sdkKey' => $sdkKey,
        ];
    }






    /**
     * Delete a Zoom meeting.
     *
     * @param string|int $meetingId The Zoom meeting ID
     * @param string|null $occurrenceId (Optional) For recurring meetings
     * @param bool $notifyHost Whether to send email to host
     * @param bool $notifyRegistrants Whether to send email to registrants
     * @return bool
     * @throws \Exception
     */
    public function deleteMeeting($meetingId, $occurrenceId = null, $notifyHost = true, $notifyRegistrants = false): bool
    {
        $tokenData = $this->generateAccessToken();
        $accessToken = $tokenData['access_token'] ?? null;

        if (!$accessToken) {
            throw new \Exception('No access token returned for Zoom meeting deletion.');
        }

        $query = [
            'schedule_for_reminder' => $notifyHost ? 'true' : 'false',
            'cancel_meeting_reminder' => $notifyRegistrants ? 'true' : 'false',
        ];

        if ($occurrenceId) {
            $query['occurrence_id'] = $occurrenceId;
        }

        $response = Http::withToken($accessToken)
            ->delete("https://api.zoom.us/v2/meetings/{$meetingId}", $query);

        if ($response->status() === 204) {
            Log::info('Zoom meeting deleted successfully', ['meeting_id' => $meetingId]);
            return true;
        }

        Log::error('Zoom deleteMeeting failed', [
            'status' => $response->status(),
            'meeting_id' => $meetingId,
            'body' => $response->body(),
        ]);

        throw new \Exception('Unable to delete Zoom meeting (status ' . $response->status() . ').');
    }




    /**
     * Update a Zoom meeting.
     *
     * @param int|string $meetingId The Zoom meeting ID
     * @param array $data The fields to update (e.g. topic, start_time, duration)
     * @param string|null $occurrenceId (Optional) Occurrence ID for recurring meeting
     * @return array The updated meeting response
     * @throws \Exception
     */
    public function updateMeeting($meetingId, array $data, $occurrenceId = null): array
    {
        $tokenData = $this->generateAccessToken();
        $accessToken = $tokenData['access_token'] ?? null;

        if (!$accessToken) {
            throw new \Exception('No access token returned for Zoom meeting update.');
        }

        if (isset($data['start_time']) && $data['start_time'] instanceof DateTimeInterface) {
            $data['start_time'] = $data['start_time']->format(DateTimeInterface::ATOM);
        }

        $url = "https://api.zoom.us/v2/meetings/{$meetingId}";
        if ($occurrenceId) {
            $url .= '?occurrence_id=' . $occurrenceId;
        }

        $response = Http::withToken($accessToken)
            ->patch($url, $data);

        if ($response->successful()) {
            $responseData = $response->json();
            Log::info('Zoom meeting updated successfully', [
                'meeting_id' => $meetingId,
                'response' => $responseData,
            ]);
            return $responseData ?: ['success' => true]; // Ensure we always return an array
        }

        Log::error('Zoom updateMeeting failed', [
            'status' => $response->status(),
            'meeting_id' => $meetingId,
            'data' => $data,
            'body' => $response->body(),
        ]);

        throw new \Exception('Unable to update Zoom meeting (status ' . $response->status() . ').');
    }




}
