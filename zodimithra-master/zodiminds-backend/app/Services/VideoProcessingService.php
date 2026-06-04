<?php

namespace App\Services;

use Symfony\Component\Process\Process;
use Symfony\Component\Process\Exception\ProcessFailedException;

class VideoProcessingService
{
    /**
     * Maximum file size in bytes before compression kicks in (10 MB)
     */
    const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

    /**
     * Target file size for compressed output in MB (9 MB to safely stay under limit)
     */
    const TARGET_SIZE_MB = 9;
    /**
     * Get video metadata using ffprobe
     *
     * @param string $filePath Path to the video file
     * @return array Video metadata (duration, file_size, format, resolution)
     * @throws \Exception
     */
    public function getVideoMetadata(string $filePath): array
    {
        if (!file_exists($filePath)) {
            throw new \Exception("Video file not found: $filePath");
        }

        // Get file size
        $fileSize = filesize($filePath);

        // Get duration and resolution using ffprobe
        $metadata = $this->extractMetadataWithFfprobe($filePath);

        // Get video format from file extension
        $format = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));

        return [
            'duration' => $metadata['duration'],
            'file_size' => $fileSize,
            'video_format' => $format,
            'resolution' => $metadata['resolution'],
        ];
    }

    /**
     * Extract video metadata using ffprobe with JSON output
     *
     * @param string $filePath Path to the video file
     * @return array Contains duration and resolution
     * @throws \Exception
     */
    protected function extractMetadataWithFfprobe(string $filePath): array
    {
        // Use JSON output format for reliable parsing
        $process = new Process([
            'ffprobe',
            '-v', 'error',
            '-select_streams', 'v:0',
            '-show_entries', 'format=duration : stream=width,height',
            '-of', 'json',
            $filePath
        ]);

        try {
            $process->mustRun();
            $output = trim($process->getOutput());
            $data = json_decode($output, true);

            if (!$data) {
                throw new \Exception("Failed to parse ffprobe JSON output");
            }

            $duration = 0;
            $width = 0;
            $height = 0;

            // Extract duration from format section
            if (isset($data['format']['duration'])) {
                $duration = (int) floor((float) $data['format']['duration']);
            }

            // Extract width and height from stream section
            if (isset($data['streams'][0]['width']) && isset($data['streams'][0]['height'])) {
                $width = (int) $data['streams'][0]['width'];
                $height = (int) $data['streams'][0]['height'];
            }

            $resolution = ($width && $height) ? "{$width}x{$height}" : 'unknown';

            return [
                'duration' => max(0, $duration), // Ensure non-negative
                'resolution' => $resolution,
            ];
        } catch (ProcessFailedException $exception) {
            throw new \Exception("FFprobe error: " . $exception->getMessage());
        }
    }

    /**
     * Generate thumbnail from video at specific time (seconds)
     *
     * @param string $videoPath Path to the video file
     * @param string $thumbnailPath Output path for the thumbnail
     * @param int $atSeconds Timestamp in seconds to capture (default: 5 seconds)
     * @return bool Success status
     * @throws \Exception
     */
    public function generateThumbnail(string $videoPath, string $thumbnailPath, int $atSeconds = 5): bool
    {
        if (!file_exists($videoPath)) {
            throw new \Exception("Video file not found: $videoPath");
        }

        // Ensure output directory exists
        $outputDir = dirname($thumbnailPath);
        if (!is_dir($outputDir)) {
            mkdir($outputDir, 0755, true);
        }

        $process = new Process([
            'ffmpeg',
            '-i', $videoPath,
            '-ss', (string) $atSeconds,
            '-vframes', '1',
            '-q:v', '2',
            '-y',
            $thumbnailPath
        ]);

        try {
            $process->mustRun();
            return file_exists($thumbnailPath);
        } catch (ProcessFailedException $exception) {
            throw new \Exception("FFmpeg thumbnail generation failed: " . $exception->getMessage());
        }
    }
    /**
     * Compress a video using FFmpeg to stay under MAX_SIZE_BYTES.
     * Uses constant-rate factor (CRF) encoding to reduce bitrate.
     * If the file is under the limit, skips compression and returns original path.
     *
     * @param string $inputPath  Absolute path to the uploaded video
     * @param string $outputDir  Directory to save the compressed file
     * @return string            Path to the (possibly compressed) video file
     * @throws \Exception
     */
    public function compressIfNeeded(string $inputPath, string $outputDir): string
    {
        // Skip compression if already within limit
        if (filesize($inputPath) <= self::MAX_SIZE_BYTES) {
            return $inputPath;
        }

        if (!is_dir($outputDir)) {
            mkdir($outputDir, 0755, true);
        }

        $filename = pathinfo($inputPath, PATHINFO_FILENAME);
        $outputPath = $outputDir . DIRECTORY_SEPARATOR . $filename . '_compressed.mp4';

        // Get duration to calculate required bitrate
        $metadata  = $this->extractMetadataWithFfprobe($inputPath);
        $duration  = max(1, $metadata['duration']); // seconds, minimum 1

        // Target bitrate (kbps): (target_MB * 8 * 1024) / duration_seconds, minus 128k for audio
        $targetKbps = (int) floor((self::TARGET_SIZE_MB * 8 * 1024) / $duration) - 128;
        $targetKbps = max(100, $targetKbps); // Floor at 100kbps for extremely long videos

        $process = new Process([
            'ffmpeg',
            '-i',        $inputPath,
            '-c:v',      'libx264',    // H.264 codec for wide compatibility
            '-b:v',      $targetKbps . 'k',
            '-maxrate',  ($targetKbps * 2) . 'k',
            '-bufsize',  ($targetKbps * 4) . 'k',
            '-preset',   'fast',       // Balance speed/compression
            '-crf',      '28',         // Quality trade-off (lower = better, 18-28 is typical)
            '-c:a',      'aac',
            '-b:a',      '128k',
            '-movflags', '+faststart', // Stream-optimized MP4
            '-y',                      // Overwrite output
            $outputPath,
        ]);

        $process->setTimeout(600); // Allow up to 10 minutes for large videos

        try {
            $process->mustRun();

            if (!file_exists($outputPath)) {
                throw new \Exception('FFmpeg compression produced no output file.');
            }

            // Delete original un-compressed upload after successful compression
            @unlink($inputPath);

            return $outputPath;
        } catch (ProcessFailedException $e) {
            throw new \Exception('FFmpeg compression failed: ' . $e->getMessage());
        }
    }
}
