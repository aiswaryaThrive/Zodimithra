import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Eye, Clock, Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import { fmt } from '@/utils/common-utils';
import fallback from '@/assets/shared/fallback.png';

interface HeroVlogCardProps {
  vlog: any;
  isPlaying: boolean;
  isFullscreen: boolean;
  isMuted: boolean;
  initialTime?: number;
  shouldResumePlayback?: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  onTogglePlay: (e: React.MouseEvent) => void;
  onToggleMute: (e: React.MouseEvent) => void;
  onToggleFullscreen: (e: React.MouseEvent) => void;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
}

export default function HeroVlogCard({
  vlog,
  isPlaying,
  isFullscreen,
  isMuted,
  initialTime = 0,
  shouldResumePlayback = false,
  videoRef,
  onTogglePlay,
  onToggleMute,
  onToggleFullscreen,
  onPlay,
  onPause,
  onEnded,
}: HeroVlogCardProps) {
  const [showControls, setShowControls] = useState(true);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [scrubTime, setScrubTime] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const timeoutRef = useRef<number | null>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const scrubCleanupRef = useRef<(() => void) | null>(null);

  const progressMax = duration || vlog?.duration || 0;
  const progressValue = Math.min(currentTime, progressMax || 0);
  const displayedProgress = isScrubbing ? scrubTime : progressValue;
  const displayedPercent = progressMax > 0 ? (displayedProgress / progressMax) * 100 : 0;
  const bufferedPercent = progressMax > 0 ? (Math.min(buffered, progressMax) / progressMax) * 100 : 0;

  const resetControlsTimeout = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3500);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted, videoRef]);

  useEffect(() => {
    if (isPlaying) {
      resetControlsTimeout();
    } else {
      setShowControls(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    }

    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    if (!isScrubbing) {
      setScrubTime(progressValue);
    }
  }, [isScrubbing, progressValue]);

  useEffect(() => {
    setShowControls(true);
    setIsScrubbing(false);
    setScrubTime(initialTime);
    setCurrentTime(initialTime);
    setDuration(0);
    setBuffered(0);
  }, [initialTime, vlog?.id, vlog?.video_path, vlog?.video_url]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) {
      return;
    }

    const applyResume = () => {
      if (initialTime > 0) {
        vid.currentTime = initialTime;
        setCurrentTime(initialTime);
      }

      if (shouldResumePlayback) {
        vid.play().catch(() => { });
      }
    };

    if (vid.readyState >= 1) {
      applyResume();
      return;
    }

    vid.addEventListener('loadedmetadata', applyResume, { once: true });
    return () => {
      vid.removeEventListener('loadedmetadata', applyResume);
    };
  }, [initialTime, shouldResumePlayback, videoRef, vlog?.id, vlog?.video_path, vlog?.video_url]);

  useEffect(() => {
    return () => {
      scrubCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (isFullscreen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const handleWrapperTap = (e: React.MouseEvent) => {
    if (
      (e.target as HTMLElement).closest('button') ||
      (e.target as HTMLElement).closest('[data-progress-slider="true"]')
    ) {
      return;
    }

    if (!isPlaying) {
      onTogglePlay(e);
      return;
    }

    setShowControls((prev) => {
      const next = !prev;
      if (next) {
        resetControlsTimeout();
      }
      return next;
    });
  };

  const getSeekTimeFromClientX = (clientX: number) => {
    const rect = progressTrackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || progressMax <= 0) {
      return 0;
    }

    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return ratio * progressMax;
  };

  const startScrubbing = (clientX: number) => {
    const nextTime = getSeekTimeFromClientX(clientX);
    setIsScrubbing(true);
    setScrubTime(nextTime);
    resetControlsTimeout();
  };

  const handleScrubChange = (clientX: number) => {
    setScrubTime(getSeekTimeFromClientX(clientX));
    resetControlsTimeout();
  };

  const finishScrubbing = (clientX?: number) => {
    const nextTime = typeof clientX === 'number' ? getSeekTimeFromClientX(clientX) : scrubTime;
    const vid = videoRef.current;

    setIsScrubbing(false);
    setScrubTime(nextTime);

    if (vid) {
      vid.currentTime = nextTime;
    }

    setCurrentTime(nextTime);
    resetControlsTimeout();
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (progressMax <= 0) {
      return;
    }

    e.stopPropagation();
    e.preventDefault();

    scrubCleanupRef.current?.();
    startScrubbing(e.clientX);

    const move = (event: PointerEvent) => {
      event.preventDefault();
      handleScrubChange(event.clientX);
    };

    const end = (event: PointerEvent) => {
      event.preventDefault();
      finishScrubbing(event.clientX);
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      scrubCleanupRef.current = null;
    };

    scrubCleanupRef.current = cleanup;

    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', end, { passive: false });
    window.addEventListener('pointercancel', end, { passive: false });
  };

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) {
      return;
    }

    setCurrentTime(vid.currentTime);
    if (vid.buffered.length > 0) {
      setBuffered(vid.buffered.end(vid.buffered.length - 1));
    }
  };

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (!vid) {
      return;
    }

    setDuration(vid.duration || 0);
    setCurrentTime(vid.currentTime || 0);
    if (vid.buffered.length > 0) {
      setBuffered(vid.buffered.end(vid.buffered.length - 1));
    } else {
      setBuffered(0);
    }
  };

  if (!vlog) return null;

  return (
    <div
      onClick={handleWrapperTap}
      className={`relative overflow-hidden ${isFullscreen
        ? 'fixed inset-0 z-[200] bg-black flex flex-col justify-center w-full h-full !m-0 !rounded-none shadow-2xl'
        : 'mx-4 h-[200px] rounded-[16px] shadow-2xl transition-[height,border-radius] duration-300'
        }`}
    >
      <video
        ref={videoRef as any}
        src={vlog.video_path || vlog.video_url || ''}
        poster={vlog.thumbnail || '/placeholder-vlog.jpg'}
        className={`absolute inset-0 w-full h-full ${isFullscreen ? 'object-contain' : 'object-cover'}`}
        playsInline
        preload="metadata"
        onTimeUpdate={handleVideoTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={onPlay}
        onPause={onPause}
        onEnded={onEnded}
      />

      <div
        className={`absolute inset-0 transition-all duration-500 bg-gradient-to-t pointer-events-none ${showControls
          ? 'from-black/85 via-black/30 to-transparent opacity-100'
          : 'from-transparent to-transparent opacity-0'
          }`}
      />

      <div
        className={`absolute top-3 right-2.5 flex items-center gap-2 ${isFullscreen ? "pt-20" : "pt-0"} transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      >
        {vlog.duration && (
          <div className="bg-black/50 backdrop-blur-[2px] text-white text-[11px] px-[10px] py-[4px] rounded-full flex items-center gap-1">
            <Clock size={12} />
            <span>{fmt.duration(vlog.duration)}</span>
          </div>
        )}

        <button
          onClick={onToggleFullscreen}
          className="bg-black/60 backdrop-blur-md text-white px-2 py-2 rounded-full hover:bg-[#C49A4A] transition-colors active:scale-90"
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-3 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      >
        {(progressMax > 0 || isFullscreen) && (
          <div className="w-full group/progress cursor-pointer flex items-center gap-3">
            <span className="text-[10px] text-white/80 font-medium">{fmt.time(displayedProgress)}</span>
            <div
              data-progress-slider="true"
              className="relative flex-1 px-1 flex items-center cursor-pointer"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -inset-y-4 inset-x-0 z-0 bg-transparent" />
              <div
                ref={progressTrackRef}
                role="slider"
                aria-label="Seek video"
                aria-valuemin={0}
                aria-valuemax={progressMax}
                aria-valuenow={displayedProgress}
                tabIndex={progressMax > 0 ? 0 : -1}
                onPointerDown={handleTrackPointerDown}
                className="relative z-10 h-1.5 w-full rounded-full bg-white/30"
                style={{ touchAction: 'none' }}
              >
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-white/20"
                  style={{ width: `${bufferedPercent}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-[#C49A4A]"
                  style={{ width: `${displayedPercent}%` }}
                />
                <div
                  className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#C49A4A] shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                  style={{ left: `calc(${displayedPercent}% - 6px)` }}
                />
              </div>
            </div>
            <span className="text-[10px] text-white/80 font-medium">{fmt.time(progressMax)}</span>
          </div>
        )}

        <div className="flex items-end justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              {vlog.is_live && (
                <div className="bg-[#EF4444] text-white text-[10px] font-semibold px-2 py-0.5 rounded-[4px] flex items-center gap-1 uppercase tracking-[0.25px]">
                  <span className="w-1 h-1 bg-white rounded-full" />
                  LIVE
                </div>
              )}

              {vlog.views_count > 0 && (
                <div className="bg-white/15 backdrop-blur-[2px] text-white/90 text-[11px] px-[10px] py-[2px] rounded-full flex items-center gap-1.5">
                  <Eye size={12} className="text-white/70" />
                  {fmt.views(vlog.views_count)} {vlog.is_live ? 'watching' : 'views'}
                </div>
              )}
            </div>

            <h2 className={`text-white font-semibold leading-[20px] mb-2 pr-4 ${isFullscreen ? 'text-[22px]' : 'text-[16px]'}`}>
              {vlog.title}
            </h2>

            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full overflow-hidden bg-white/20 flex items-center justify-center flex-shrink-0">
                {vlog.astrologer?.image ? (
                  <img src={vlog.astrologer.image} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                ) : (
                  <User size={12} className="text-[#2C1911]" />
                )}
              </div>

              <div className="flex items-center gap-1 text-[12px]">
                <span className="text-white/80">{vlog.astrologer?.name || 'Astro Expert'}</span>
                {vlog.astrologer?.role && (
                  <>
                    <span className="text-white/30">•</span>
                    <span className="text-white/50 text-[11px]">{vlog.astrologer?.role}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isFullscreen && (
              <button
                onClick={onToggleMute}
                className="w-9 h-9 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            )}

            <button
              onClick={onTogglePlay}
              className="w-9 h-9 bg-white/25 backdrop-blur-[2px] rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform hover:bg-white/40"
            >
              {isPlaying ? (
                <Pause size={18} className="text-white fill-white" />
              ) : (
                <Play size={18} className="text-white fill-white ml-0.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
