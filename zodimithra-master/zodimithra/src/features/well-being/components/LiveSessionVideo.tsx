import React, { useRef, useState, useEffect } from 'react';
import { Maximize2, MessageCircle, MoreVertical, Play, Pause } from 'lucide-react';

interface LiveSessionVideoProps {
    image: string;
    title: string;
    viewerCount: number | string;
    isLive?: boolean;
    videoUrl?: string;
    authorName?: string;
    authorRole?: string;
    authorAvatar?: string;
}

const Rewind15Icon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <text x="12" y="15" fontSize="7" fontWeight="900" fill="currentColor" textAnchor="middle" stroke="none">15</text>
    </svg>
);

const Forward15Icon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M21 12a9 9 0 1 1-9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <text x="12" y="15" fontSize="7" fontWeight="900" fill="currentColor" textAnchor="middle" stroke="none">15</text>
    </svg>
);

export default function LiveSessionVideo({ image, title, viewerCount, isLive, videoUrl, authorName, authorRole, authorAvatar }: LiveSessionVideoProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const activeVideoUrl = videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

    const buttonStyle = {
        background: 'rgba(42, 11, 7, 0.25)',
        boxShadow: 'inset -0.352135px 0.352135px 0.352135px -0.704271px rgba(255, 255, 255, 0.35)',
        backdropFilter: 'blur(4.82227px)',
        WebkitBackdropFilter: 'blur(4.82227px)',
    };

    const handlePlayPause = () => {
        if (!videoRef.current) return;

        if (isPlaying) {
            videoRef.current.pause();
            setIsPlaying(false);
        } else {
            videoRef.current.play().catch(err => console.log("Playback failed:", err));
            setIsPlaying(true);
            setHasStarted(true);
        }
    };

    const handleRewind = () => {
        if (!videoRef.current) return;
        videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 15);
    };

    const handleForward = () => {
        if (!videoRef.current) return;
        videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + 15);
    };

    const handleTimeUpdate = () => {
        if (!videoRef.current) return;
        setCurrentTime(videoRef.current.currentTime);
    };

    const handleLoadedMetadata = () => {
        if (!videoRef.current) return;
        setDuration(videoRef.current.duration);
    };

    const handleVideoEnded = () => {
        setIsPlaying(false);
    };

    const handleFullscreen = () => {
        if (!containerRef.current) return;
        if (!document.fullscreenElement) {
            containerRef.current.requestFullscreen().catch(err => {
                console.error("Error attempting to enable full-screen mode:", err);
            });
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <div className="w-full max-w-[407px] mx-auto flex flex-col z-10">
            {/* Video container */}
            <div 
                ref={containerRef}
                className="relative w-full aspect-[407/188.07] rounded-[9.64px] overflow-hidden bg-black flex flex-col justify-between"
                style={{ flex: 'none', order: 0, flexGrow: 0 }}
            >
                {/* Background Thumbnail Image (Visible when not started) */}
                {!hasStarted && (
                    <div className="absolute inset-0 z-0">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover"
                        />
                        {/* Overlay gradient */}
                        <div 
                            className="absolute inset-0"
                            style={{ background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3))' }}
                        />
                    </div>
                )}

                {/* Native Video Element */}
                <video
                    ref={videoRef}
                    src={activeVideoUrl}
                    className={`absolute inset-0 w-full h-full object-cover z-0 ${hasStarted ? 'block' : 'hidden'}`}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={handleVideoEnded}
                    playsInline
                />

                {/* Dark overlay for controls when playing */}
                {hasStarted && (
                    <div 
                        className="absolute inset-0 z-0 bg-black/10 pointer-events-none"
                    />
                )}

                {/* Top Right Extra Options Bar */}
                <div 
                    className="absolute right-0 top-0 flex flex-row items-start z-10"
                    style={{
                        padding: '11.5735px 15.4313px',
                        gap: '3.86px',
                        height: '46.29px',
                    }}
                >
                    {/* Maximize Button */}
                    <button
                        onClick={handleFullscreen}
                        className="flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
                        style={{
                            ...buttonStyle,
                            width: '23.15px',
                            height: '23.15px',
                        }}
                    >
                        <Maximize2 size={10} className="text-white stroke-[2.5]" />
                    </button>

                    {/* Chat Button */}
                    <button
                        className="flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
                        style={{
                            ...buttonStyle,
                            width: '23.15px',
                            height: '23.15px',
                        }}
                    >
                        <MessageCircle size={10} className="text-white fill-transparent stroke-[2.5]" />
                    </button>

                    {/* More Button */}
                    <button
                        className="flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
                        style={{
                            ...buttonStyle,
                            width: '23.15px',
                            height: '23.15px',
                        }}
                    >
                        <MoreVertical size={10} className="text-white stroke-[2.5]" />
                    </button>
                </div>

                {/* Main Controller Center Row */}
                <div 
                    className="absolute flex flex-row justify-center items-center z-10"
                    style={{
                        gap: '7.72px',
                        width: '123.45px',
                        height: '46.29px',
                        left: 'calc(50% - 123.45px/2)',
                        top: 'calc(50% - 46.29px/2)',
                    }}
                >
                    {/* Rewind Button */}
                    <button
                        onClick={handleRewind}
                        className="flex items-center justify-center rounded-full hover:scale-105 active:scale-95 transition-transform"
                        style={{
                            ...buttonStyle,
                            width: '30.86px',
                            height: '30.86px',
                        }}
                    >
                        <Rewind15Icon />
                    </button>

                    {/* Center Play/Pause Button */}
                    <button
                        onClick={handlePlayPause}
                        className="flex items-center justify-center rounded-full hover:scale-105 active:scale-95 transition-transform"
                        style={{
                            ...buttonStyle,
                            width: '46.29px',
                            height: '46.29px',
                        }}
                    >
                        <div 
                            className="flex items-center justify-center rounded-full"
                            style={{
                                width: '27.97px',
                                height: '27.97px',
                            }}
                        >
                            {isPlaying ? (
                                <Pause size={14} fill="white" stroke="none" className="text-white" />
                            ) : (
                                <Play size={14} fill="white" stroke="none" className="text-white ml-[2px]" />
                            )}
                        </div>
                    </button>

                    {/* Fast Forward Button */}
                    <button
                        onClick={handleForward}
                        className="flex items-center justify-center rounded-full hover:scale-105 active:scale-95 transition-transform"
                        style={{
                            ...buttonStyle,
                            width: '30.86px',
                            height: '30.86px',
                        }}
                    >
                        <Forward15Icon />
                    </button>
                </div>

                {/* Bottom Progress Bar & Info */}
                <div 
                    className="absolute left-0 right-0 bottom-[0.07px] flex flex-col items-start z-10"
                    style={{
                        height: '63.4px',
                        padding: '23.1469px 15.4313px 11.5735px',
                        gap: '5.79px',
                        background: 'linear-gradient(180deg, rgba(13, 15, 20, 0) 0%, rgba(13, 15, 20, 0.9) 80.37%)',
                        backdropFilter: 'blur(0.482227px)',
                        WebkitBackdropFilter: 'blur(0.482227px)',
                    }}
                >
                    {/* Info & Titles Row */}
                    <div className="flex flex-row justify-between items-end w-full">
                        {/* Titles */}
                        <div className="flex flex-col items-start" style={{ gap: '1.93px' }}>
                            {/* Title text */}
                            <p 
                                className="font-Poppins font-normal text-white truncate"
                                style={{
                                    fontSize: '9.64455px',
                                    lineHeight: '100%',
                                    maxWidth: '240px',
                                }}
                            >
                                {title}
                            </p>
                            {/* Subtitle text */}
                            <p 
                                className="font-Poppins font-light text-[#BBBBBB]"
                                style={{
                                    fontSize: '6.75118px',
                                    lineHeight: '10px',
                                }}
                            >
                                Discover peace through sacred sounds
                            </p>
                        </div>

                        {/* Live indicator and viewerCount */}
                        {isLive && (
                            <div className="flex flex-row justify-center items-center" style={{ gap: '2px' }}>
                                <div 
                                    className="rounded-full bg-[#FF0000] animate-pulse"
                                    style={{ width: '4px', height: '4px' }}
                                />
                                <span 
                                    className="font-Poppins font-light text-white leading-none uppercase tracking-wider"
                                    style={{ fontSize: '6.75118px' }}
                                >
                                    Live
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Progress bar */}
                    <div className="w-full relative mt-[2px]" style={{ height: '0.96px' }}>
                        {/* Background track (Fulltime) */}
                        <div 
                            className="absolute inset-0 bg-[#D9D9D9] opacity-40 rounded-full"
                            style={{ height: '0.96px' }}
                        />
                        {/* Progress track (Progress) */}
                        <div 
                            className="absolute left-0 top-0 bg-white rounded-full"
                            style={{ 
                                height: '0.96px',
                                width: `${progressPercent || 38}%`, // Simulated 38% progress fallback, real video playback width otherwise
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Title & Subtitle Below Video Session */}
            <div 
                className="flex flex-col items-start mt-4 px-1"
                style={{
                    gap: '4px',
                    width: '100%',
                    maxWidth: '407px',
                    flex: 'none',
                    order: 0,
                    flexGrow: 0,
                }}
            >
                {/* Title */}
                <h2 
                    className="font-Poppins font-normal text-[#2A0B07] text-left leading-none"
                    style={{
                        fontSize: '16px',
                        lineHeight: '100%',
                        width: '100%',
                        maxWidth: '247px',
                        flex: 'none',
                        order: 0,
                        flexGrow: 0,
                    }}
                >
                    {title}
                </h2>
                <p 
                    className="font-Poppins font-light text-[#2A0B07] text-left truncate w-full"
                    style={{
                        fontSize: '11px',
                        lineHeight: '16px',
                        flex: 'none',
                        order: 1,
                        flexGrow: 0,
                    }}
                >
                    Discover peace through sacred sounds
                </p>
            </div>

            {/* Presenter Follow Row */}
            {(authorName || authorAvatar) && (
                <div 
                    className="flex flex-row justify-between items-center mt-2 border-b border-[#EBE0D5]/30 pb-3"
                    style={{
                        padding: '15px 0px',
                        gap: '10px',
                        width: '100%',
                        maxWidth: '407px',
                        height: '61px',
                        flex: 'none',
                        order: 1,
                        flexGrow: 0,
                    }}
                >
                    {/* Left: Avatar and Names */}
                    <div 
                        className="flex flex-row items-center"
                        style={{
                            gap: '17px',
                            height: '31px',
                            flex: 'none',
                            order: 0,
                            flexGrow: 0,
                        }}
                    >
                        {/* Avatar */}
                        {authorAvatar && (
                            <img
                                src={authorAvatar}
                                alt={authorName || "Presenter"}
                                className="rounded-full object-cover bg-[#EBE0D5]"
                                style={{
                                    width: '31px',
                                    height: '31px',
                                    flex: 'none',
                                    order: 0,
                                    flexGrow: 0,
                                }}
                            />
                        )}

                        {/* Name & Role */}
                        <div 
                            className="flex flex-row items-baseline gap-1.5 font-sans"
                            style={{
                                height: '17px',
                                flex: 'none',
                                order: 1,
                                flexGrow: 0,
                            }}
                        >
                            <span 
                                className="font-semibold text-[#2A0B07] font-SofiaSans"
                                style={{
                                    fontSize: '14px',
                                    lineHeight: '17px',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                {authorName}
                            </span>
                            {authorRole && (
                                <span 
                                    className="font-light text-[#2A0B07]/60 font-SofiaSans"
                                    style={{
                                        fontSize: '12px',
                                        lineHeight: '17px',
                                    }}
                                >
                                    {authorRole}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Right: Follow Button */}
                    <button 
                        className="flex flex-row justify-center items-center hover:bg-[#dba853] transition-colors"
                        style={{
                            width: '94px',
                            height: '30.79px',
                            background: '#EBB863',
                            borderRadius: '9.72414px',
                            flex: 'none',
                            order: 1,
                            flexGrow: 0,
                        }}
                    >
                        <span 
                            className="font-semibold text-[#2A0B07] font-SofiaSans"
                            style={{
                                fontSize: '11.3448px',
                                lineHeight: '15px',
                            }}
                        >
                            Follow
                        </span>
                    </button>
                </div>
            )}
        </div>
    );
}
