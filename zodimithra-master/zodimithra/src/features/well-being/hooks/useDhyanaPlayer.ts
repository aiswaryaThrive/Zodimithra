import { useRef, useState, useCallback, useEffect } from "react";
import {
    useStartDhyanaSessionMutation,
    useCompleteDhyanaSessionMutation,
    useStopDhyanaSessionMutation,
} from "@/store/well-being/api/dhyana-api";

interface UseDhyanaPlayerOptions {
    mode: 'guided' | 'unguided';
    bgMusicId: number | null;
    bgMusicUrl: string | null;
    vocalGuideUrl: string | null;
    durationMinutes: number;
}

export function useDhyanaPlayer({
    mode,
    bgMusicId,
    bgMusicUrl,
    vocalGuideUrl,
    durationMinutes,
}: UseDhyanaPlayerOptions) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    const sessionIdRef = useRef<number | null>(null);
    const bgAudioRef = useRef<HTMLAudioElement | null>(null);
    const vocalAudioRef = useRef<HTMLAudioElement | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const elapsedRef = useRef(0);

    const [startSession] = useStartDhyanaSessionMutation();
    const [completeSession] = useCompleteDhyanaSessionMutation();
    const [stopSession] = useStopDhyanaSessionMutation();

    const totalSeconds = durationMinutes * 60;
    const progress = totalSeconds > 0 ? Math.round((elapsedSeconds / totalSeconds) * 100) : 0;

    const stopAudio = useCallback(() => {
        bgAudioRef.current?.pause();
        vocalAudioRef.current?.pause();
    }, []);

    const clearTimer = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const handleComplete = useCallback(async () => {
        clearTimer();
        stopAudio();
        setIsPlaying(false);
        elapsedRef.current = 0;
        setElapsedSeconds(0);
        if (sessionIdRef.current) {
            await completeSession(sessionIdRef.current);
            sessionIdRef.current = null;
        }
    }, [clearTimer, stopAudio, completeSession]);

    const play = useCallback(async () => {
        if (!bgMusicId || !bgMusicUrl) return;

        const resumeAt = elapsedRef.current;

        // Set up and start audio immediately while still in the user-gesture stack.
        // Calling play() after an await loses the gesture context in WebView (iOS/Android).
        if (!bgAudioRef.current || bgAudioRef.current.src !== bgMusicUrl) {
            bgAudioRef.current = new Audio(bgMusicUrl);
            bgAudioRef.current.loop = true;
        }
        bgAudioRef.current.currentTime = resumeAt;
        const bgPlayPromise = bgAudioRef.current.play();

        if (mode === 'guided' && vocalGuideUrl) {
            const isNewVocal = !vocalAudioRef.current || vocalAudioRef.current.src !== vocalGuideUrl;
            if (isNewVocal) {
                vocalAudioRef.current = new Audio(vocalGuideUrl);
                vocalAudioRef.current.loop = true;
                vocalAudioRef.current.currentTime = 0;
            }
            // For an existing paused element don't touch currentTime — it already holds
            // the correct position within the current loop cycle.
            vocalAudioRef.current.play().catch(() => null);
        }

        try {
            const result = await startSession({
                session_type: mode,
                bg_music_id: bgMusicId,
                duration_minutes: durationMinutes,
            }).unwrap();

            await bgPlayPromise;

            sessionIdRef.current = result.session_id;
            setIsPlaying(true);

            timerRef.current = setInterval(() => {
                elapsedRef.current += 1;
                const next = elapsedRef.current;
                setElapsedSeconds(next);
                if (next >= totalSeconds) {
                    handleComplete();
                }
            }, 1000);
        } catch {
            bgAudioRef.current?.pause();
            vocalAudioRef.current?.pause();
        }
    }, [bgMusicId, bgMusicUrl, vocalGuideUrl, mode, durationMinutes, totalSeconds, startSession, handleComplete]);

    const pause = useCallback(async () => {
        clearTimer();
        stopAudio();
        setIsPlaying(false);
        if (sessionIdRef.current) {
            await stopSession(sessionIdRef.current).catch(() => null);
            sessionIdRef.current = null;
        }
    }, [clearTimer, stopAudio, stopSession]);

    const toggle = useCallback(() => {
        if (isPlaying) pause();
        else play();
    }, [isPlaying, play, pause]);

    const toggleMute = useCallback(() => {
        const next = !isMuted;
        if (bgAudioRef.current) bgAudioRef.current.muted = next;
        if (vocalAudioRef.current) vocalAudioRef.current.muted = next;
        setIsMuted(next);
    }, [isMuted]);


    useEffect(() => {
        clearTimer();
        stopAudio();
        setIsPlaying(false);
        elapsedRef.current = 0;
        setElapsedSeconds(0);
        if (bgAudioRef.current) bgAudioRef.current.currentTime = 0;
        if (vocalAudioRef.current) vocalAudioRef.current.currentTime = 0;
        if (sessionIdRef.current) {
            stopSession(sessionIdRef.current).catch(() => null);
            sessionIdRef.current = null;
        }
    }, [durationMinutes]);

    useEffect(() => {
        if (!isPlaying) {
            elapsedRef.current = 0;
            setElapsedSeconds(0);
            if (bgAudioRef.current) bgAudioRef.current.currentTime = 0;
            if (vocalAudioRef.current) vocalAudioRef.current.currentTime = 0;
        }
    }, [bgMusicId, mode]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            clearTimer();
            bgAudioRef.current?.pause();
            vocalAudioRef.current?.pause();
            if (sessionIdRef.current) {
                stopSession(sessionIdRef.current).catch(() => null);
            }
        };
    }, []);

    const seek = useCallback((percent: number) => {
        if (totalSeconds <= 0) return;
        const targetSeconds = Math.round((percent / 100) * totalSeconds);
        elapsedRef.current = targetSeconds;
        setElapsedSeconds(targetSeconds);

        if (bgAudioRef.current) {
            const bgDuration = bgAudioRef.current.duration;
            // bg music loops, so seek to position within the current loop cycle
            bgAudioRef.current.currentTime = bgDuration > 0 && isFinite(bgDuration)
                ? targetSeconds % bgDuration
                : 0;
        }

        if (vocalAudioRef.current) {
            const vocalDuration = vocalAudioRef.current.duration;
            vocalAudioRef.current.currentTime = vocalDuration > 0 && isFinite(vocalDuration)
                ? targetSeconds % vocalDuration
                : 0;
        }
    }, [totalSeconds]);

    return { isPlaying, isMuted, progress, toggle, toggleMute, seek };
}
