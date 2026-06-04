import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import { useGetDailyMantraQuery } from '@/store/home/api/home-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import MusicIcon from '@/assets/home/music.png';
import Ohm from '@/assets/home/ohm.png';
import { useNavigate } from 'react-router-dom';

export default function DailyMantras() {
    const { t } = useTranslation();
    const [isPlaying, setIsPlaying] = useState(false);
    const [showTranscript, setShowTranscript] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const prevMantraIdRef = useRef<number | string | null>(null);
    const navigate = useNavigate();

    const {
        data: mantraResponse,
        isLoading,
        isError,
    } = useGetDailyMantraQuery();

    const mantra = mantraResponse?.data;

    // Stable play/pause handler
    const handlePlayPause = useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !mantra?.audio_url) return;

        if (isPlaying) {
            audio.pause();
        } else {
            // ✅ Read from audio.currentTime directly — state may lag on mobile
            audio.play().catch(err => console.error("Playback failed:", err));
        }
        setIsPlaying(!isPlaying);
    }, [isPlaying, mantra?.audio_url]);
    const formatTime = (time: number) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    // Update progress as audio plays
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            if (!isDragging) {
                setCurrentTime(audio.currentTime);
            }
            if (audio.duration && !isNaN(audio.duration)) {
                setDuration(audio.duration);
            }
        };

        const handleLoadedMetadata = () => {
            if (audio.duration && !isNaN(audio.duration)) {
                setDuration(audio.duration);
            }
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setCurrentTime(0);
        };

        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', handleLoadedMetadata);
        audio.addEventListener('ended', handleEnded);

        return () => {
            audio.removeEventListener('timeupdate', updateProgress);
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
            audio.removeEventListener('ended', handleEnded);
        };
    }, [mantra?.audio_url, isDragging]);

    // Reset state only when mantra ID actually changes
    useEffect(() => {
        if (mantra?.id && mantra.id !== prevMantraIdRef.current) {
            setIsPlaying(false);
            setCurrentTime(0);
            setShowTranscript(false);
            if (audioRef.current) {
                audioRef.current.currentTime = 0;
            }
            prevMantraIdRef.current = mantra.id;
        }
    }, [mantra?.id]);

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        if (!isNaN(time) && isFinite(time)) {
            setCurrentTime(time);
            if (audioRef.current && isFinite(audioRef.current.duration)) {
                audioRef.current.currentTime = Math.min(time, audioRef.current.duration);
            }
        }
    };

    const handleDragStart = () => {
        setIsDragging(true);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
    };
    if (isLoading) {
        return (
            <div className="py-12 flex justify-center">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    if (isError || !mantra) {
        return null;
    }

    return (
        <section className="mb-3">
            <div className="flex items-center gap-2 mb-2">
                <img src={MusicIcon} alt="" className='h-4 w-4' />
                <h1 className="text-lg font-bold  text-text-background  ">
                    {t('home.mantras.title')}
                </h1>
            </div>

            <div className="relative overflow-hidden rounded-4xl shadow-lg shadow-black/60 transition-all duration-500 bg-[#1A0E0C]">
                {/* Background with Thumbnail Effect */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center scale-110 opacity-40 transition-transform duration-1000"
                    style={{ backgroundImage: `url(${mantra.thumbnail})` }}
                />
                <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#3E211A]/40 via-[#1C0D0B]/80 to-bg-dark pointer-events-none" />

                <div className="relative z-10 p-5 md:p-5 flex flex-col items-center">
                    {/* Main Image */}
                    <div className="relative w-full aspect-[16/9] max-w-[400px] rounded-[24px] overflow-hidden shadow-2xl mb-2 group">
                        <img
                            src={mantra.thumbnail}
                            alt={mantra.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none">
                            <Music className="text-text-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" size={48} strokeWidth={1.5} />
                        </div>
                    </div>

                    {/* Title & Info */}
                    <div className="text-center ">
                        <div className="flex items-center justify-center gap-2 mb-1.5">
                            <img src={Ohm} alt="" className='h-4 w-4' />
                            <p className="text-md font-bold text-text-light">
                                {mantra.title}
                            </p>
                        </div>
                        <p className="text-text-light/90 text-xs font-normal">
                            {mantra.description}
                        </p>
                    </div>

                    {/* Audio Player Logic */}
                    <audio
                        key={mantra.id}
                        ref={audioRef}
                        src={mantra.audio_url}
                        preload="metadata"
                    />

                    {/* Progress Slider */}
                    <div className="w-full px-4 ">
                        <div className="relative group h-6 flex items-center">
                            <input
                                type="range"
                                min="0"
                                max={duration || 100}
                                value={currentTime}
                                onMouseDown={handleDragStart}
                                onMouseUp={handleDragEnd}
                                onTouchStart={handleDragStart}
                                onTouchEnd={handleDragEnd}
                                onChange={handleSeek}
                                step="0.1"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                            />
                            <div className="h-[4px] w-full bg-[#4A3525] rounded-full overflow-hidden relative z-10">
                                <div
                                    className="absolute top-0 left-0 h-full bg-[#CD9B5B] transition-all duration-75 rounded-full"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                        <div className="flex justify-between text-[14px] text-[#E0E0E0] mt-2 font-normal">
                            <span>{formatTime(currentTime)}</span>
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-4 mb-6 w-full">
                        <button className="text-text-light hover:text-text-light transition-colors">
                            <SkipBack size={18} strokeWidth={2.5} />
                        </button>
                        <div className="relative group">
                            {/* Gradient Border Wrapper */}
                            <div className="absolute -inset-[1px] rounded-full bg-gradient-to-tr from-white/20 via-white to-white/20 blur-[0.3px]" />
                            <button
                                onClick={handlePlayPause}
                                className="relative w-[62px] h-[62px] rounded-full bg-[#1A100E] flex items-center justify-center text-text-light hover:bg-black transition-all duration-300 shadow-2xl"
                            >
                                {isPlaying ? (
                                    <Pause size={24} strokeWidth={2} fill="currentColor" />
                                ) : (
                                    <Play size={24} strokeWidth={2} className="ml-1" />
                                )}
                            </button>
                        </div>
                        <button className="text-text-light hover:text-text-light transition-colors">
                            <SkipForward size={18} strokeWidth={2.5} />
                        </button>
                    </div>


                    {/* Actions */}

                    <div className=" flex w-full   justify-between  gap-2">
                        <div
                            onClick={() => setShowTranscript(!showTranscript)}
                            className={`flex  items-center justify-center whitespace-nowrap text-center py-2.5 px-4 rounded-xl  border-[1.5px] border-white text-xs font-semibold  uppercase transition-all duration-300 ${showTranscript
                                ? 'bg-bg-primary text-[#110806]'
                                : 'text-text-light hover:bg-white/10'
                                }`}
                        >
                            {t('home.mantras.transcript')}
                        </div>
                        <div className="flex items-center  whitespace-nowrap  justify-center text-center py-2.5 px-4 rounded-xl border-[1.5px] border-white text-text-light text-xs font-semibold  uppercase hover:bg-white/10 transition-all"
                            onClick={() => {
                                navigate("/well-being/mantras")
                            }}>
                            {t('home.mantras.moreMantras')}
                        </div>
                    </div>

                    {/* Transcript Panel */}
                    {showTranscript && mantra.transcript && (
                        <div className="mt-6 w-full p-2 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 animate-in fade-in slide-in-from-top-4 duration-500 ease-out">
                            <div className="max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                                <p className="text-[15px] text-[#E0E0E0] font-normal leading-relaxed whitespace-pre-line text-center">
                                    {mantra.transcript}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
