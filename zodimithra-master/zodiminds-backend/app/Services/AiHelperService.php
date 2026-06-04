<?php

namespace App\Services;


class AiHelperService
{


    /**
     * Call the AI API with a schema, command, and content using cURL.
     *
     * @param array $jsonSchema
     * @param string $command
     * @param mixed $content
     * @return array
     */
    public static function callAiApi(array $jsonSchema, string $command, $content): array
    {
        try {
            // Prepare data to send in the request
            $url = 'https://ai.howincloud.com/groq/json/';
            $data = [
                'jsonSchema' => $jsonSchema,
                'command' => $command,
                'content' => $content,
            ];

            // Initialize cURL session
            $ch = curl_init($url);

            // Set cURL options
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Content-Type: application/json',
            ]);

            // Handle SSL verification
            if (env('APP_ENV') === 'local') {
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
                curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
            } else {
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
                curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, 2);
            }

            // Execute cURL request and get the response
            $response = curl_exec($ch);


            // Check if there was an error with cURL
            if (curl_errno($ch)) {
                return [
                    'success' => false,
                    'message' => 'cURL Error: ' . curl_error($ch),
                ];
            }

            // Get HTTP response code
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

            // Close cURL session
            curl_close($ch);

            // Check if the response was successful
            if ($httpCode == 200) {
                return [
                    'success' => true,
                    'data' => json_decode($response, true),
                    'message' => 'API call successful',
                ];
            }

            return [
                'success' => false,
                'message' => 'API call failed with status ' . $httpCode,
            ];
        } catch (\Exception $e) {
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }
}