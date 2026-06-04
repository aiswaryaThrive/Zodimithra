<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */
    'zoom' => [
        'client_id' => env('ZOOM_CLIENT_ID'),
        'client_secret' => env('ZOOM_CLIENT_SECRET'),
        'account_id' => env('ZOOM_ACCOUNT_ID'),
        'meeting_sdk_key' => env('ZOOM_MEETING_SDK_KEY'),
        'meeting_sdk_secret' => env('ZOOM_MEETING_SDK_SECRET'),
    ],

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'resend' => [
        'key' => env('RESEND_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'prokerala' => [
        'is_local' => env('IS_LOCAL', true),
        'live_client_id' => env('PROKERALA_LIVE_CLIENT_ID'),
        'live_client_secret' => env('PROKERALA_LIVE_CLIENT_SECRET'),
        'sandbox_client_id' => env('PROKERALA_SANDBOX_CLIENT_ID'),
        'sandbox_client_secret' => env('PROKERALA_SANDBOX_CLIENT_SECRET'),
    ],

];
