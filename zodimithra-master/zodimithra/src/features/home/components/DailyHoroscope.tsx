import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Volume2, VolumeX, ArrowRight, BookOpen } from 'lucide-react';
import { useGetVedikaHoroscopeQuery } from '@/store/home/api/home-api';
import type { HoroscopePeriod } from '@/types/home/horoscope-types';
import { useNativeApp } from '@/context/NativeAppContext';
import bg from '@/assets/home/horoscope-bg.png';
import { MEDIA_URL } from '@/config/api';
import Sparkle from '@/assets/home/sparkle.png';


const periodLabels: Record<HoroscopePeriod, string> = {
    daily: 'Daily Horoscope',
    weekly: 'Weekly Horoscope',
    yearly: 'Yearly Horoscope',
};

interface Prediction {
    text: string;
    sentiment: string;
    score: number;
    tip: string;
}

interface DailyHoroscopeProps {
    activePeriod: HoroscopePeriod;
    onPeriodChange: (period: HoroscopePeriod) => void;
    zodiacSign: string;
}

function buildHoroscopeParagraph(predictions: Record<string, Prediction> | undefined, t: any): string {
    if (!predictions) return '';
    const { career, relationship, finance, health } = predictions;
    const parts: string[] = [];

    if (career?.text) {
        const s = career.text.split('.')[0].trim();
        parts.push(`${s}.`);
    }
    if (relationship?.text) {
        const s = relationship.text.split('.')[0].trim();
        parts.push(`${t('home.horoscope.paragraph.relationships')}${s.charAt(0).toLowerCase() + s.slice(1)}.`);
    }
    if (finance?.text) {
        const s = finance.text.split('.')[0].trim();
        parts.push(`${t('home.horoscope.paragraph.finance')}${s.charAt(0).toLowerCase() + s.slice(1)}.`);
    }
    if (health?.text) {
        const s = health.text.split('.')[0].trim();
        parts.push(`${t('home.horoscope.paragraph.health')}${s.charAt(0).toLowerCase() + s.slice(1)}.`);
    }

    return parts.join(' ');
}

const RNWebView = (window as any).ReactNativeWebView;

export default function DailyHoroscope({ activePeriod, onPeriodChange, zodiacSign }: DailyHoroscopeProps) {
    const { t, i18n } = useTranslation();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const textRef = useRef<HTMLParagraphElement>(null);

    const { platform } = useNativeApp();
    const isAndroid = platform === 'android';

    const {
        data: horoscopeData,
        isFetching: isLoading,
        isError,
    } = useGetVedikaHoroscopeQuery(
        { rashi: zodiacSign, period: activePeriod, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !zodiacSign }
    );

    const horoscopeText = buildHoroscopeParagraph(horoscopeData?.data?.predictions, t);

    const webSpeechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const speechSupported = isAndroid ? true : webSpeechSupported;

    // Listen for SPEECH_DONE from native app (Android)
    useEffect(() => {
        if (!isAndroid) return;
        const handler = (event: MessageEvent) => {
            try {
                const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
                if (data?.type === 'SPEECH_DONE') setIsSpeaking(false);
            } catch {
                // ignore malformed messages
            }
        };
        window.addEventListener('message', handler);
        document.addEventListener('message', handler as EventListener);
        return () => {
            window.removeEventListener('message', handler);
            document.removeEventListener('message', handler as EventListener);
        };
    }, [isAndroid]);

    const handleSpeak = useCallback(() => {
        if (!horoscopeText) return;

        if (isAndroid) {
            if (isSpeaking) {
                RNWebView?.postMessage(JSON.stringify({ type: 'stop_speak' }));
                setIsSpeaking(false);
            } else {
                RNWebView?.postMessage(JSON.stringify({ type: 'speak_text', data: horoscopeText }));
                setIsSpeaking(true);
            }
            return;
        }

        if (!webSpeechSupported) return;

        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(horoscopeText);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
    }, [horoscopeText, isSpeaking, isAndroid, webSpeechSupported]);

    // Stop speech when horoscope text changes or component unmounts
    useEffect(() => {
        return () => {
            if (isAndroid) {
                RNWebView?.postMessage(JSON.stringify({ type: 'stop_speak' }));
            } else if (webSpeechSupported) {
                window.speechSynthesis.cancel();
            }
            setIsSpeaking(false);
        };
    }, [horoscopeText, isAndroid, webSpeechSupported]);

    useEffect(() => {
        setIsExpanded(false);
    }, [horoscopeText]);

    useEffect(() => {
        if (textRef.current && !isExpanded) {
            setIsOverflowing(textRef.current.scrollHeight > textRef.current.clientHeight);
        }
    }, [horoscopeText, isExpanded, isLoading]);

    return (
        <section className="rounded-[16px] mb-4 shadow-lg shadow-black/50 border border-white overflow-hidden relative bg-gradient-to-r from-[#530534] to-[#D25200]">
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `url(${bg})`,
                    backgroundSize: 'cover',
                    scale: 1.1,
                    backgroundPosition: 'right bottom',
                    backgroundRepeat: 'no-repeat',
                    mixBlendMode: 'overlay'
                }}
            />

            {/* Tabs */}
            <div className="flex relative z-10 ">
                <div
                    onClick={() => onPeriodChange('daily')}
                    className={`flex-1 py-3 text-xs font-medium text-center transition-all duration-200 ${activePeriod === 'daily' ? 'bg-text-foreground border-b-4 border-[#C74A4E] text-[#4A2012]' : 'border-none text-text-light '}`}
                >
                    {t('home.horoscope.tabs.daily')}
                </div>
                <div
                    onClick={() => onPeriodChange('weekly')}
                    className={`flex-1 py-3 text-xs font-medium text-center transition-all duration-200 ${activePeriod === 'weekly' ? 'bg-text-foreground border-b-4 border-[#C74A4E] text-[#4A2012]' : 'border-none text-text-light '}`}
                >
                    {t('home.horoscope.tabs.weekly')}
                </div>
                <div
                    onClick={() => onPeriodChange('yearly')}
                    className={`flex-1 py-3 text-xs font-medium text-center transition-all duration-200 ${activePeriod === 'yearly' ? 'bg-text-foreground border-b-4 border-[#C74A4E] text-[#4A2012] ' : 'border-none text-text-light '}`}
                >
                    {t('home.horoscope.tabs.yearly')}
                </div>
            </div>

            <div className="p-4 relative z-10">
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                        <img src={Sparkle} alt="sparkle" className="w-4 h-4" />
                        <h1 className="text-lg font-bold text-text-foreground">
                            {t(`home.horoscope.title.${activePeriod}`)}
                        </h1>
                    </div>
                    {speechSupported && (
                        <button
                            onClick={handleSpeak}
                            disabled={!horoscopeText}
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${isSpeaking ? 'bg-[#F2CD80] text-[#4A2012]' : 'bg-white/20 text-[#F2CD80] hover:bg-white/30'}`}
                        >
                            {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                        </button>
                    )}
                </div>

                {isLoading ? (
                    <div className="space-y-2 animate-pulse mb-3">
                        <div className="h-3 bg-white/20 rounded-full w-full" />
                        <div className="h-3 bg-white/20 rounded-full w-[90%]" />
                        <div className="h-3 bg-white/20 rounded-full w-[75%]" />
                    </div>
                ) : isError ? (
                    <p className="text-[13px] text-red-200 font-medium mb-">
                        {t('home.horoscope.unableToLoad')}
                    </p>
                ) : (
                    <div className="mb-3">
                        <p
                            ref={textRef}
                            className={`text-[13px] text-text-light/90 font-medium leading-[1.6] ${!isExpanded ? 'line-clamp-3' : ''}`}
                        >
                            {horoscopeText}
                        </p>
                    </div>
                )}

                {(isOverflowing || isExpanded) && !isLoading && !isError && (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex pb-3 items-center gap-2 mb-2 text-text-foreground font-semibold text-sm hover:opacity-80 transition-opacity"
                    >
                        <BookOpen size={14} />
                        <h1 className='text-sm '>{isExpanded ? t('home.horoscope.showLess') : t('home.horoscope.readFull')}</h1>
                        <ArrowRight size={14} className={`ml-1 transition-transform ${isExpanded ? '-rotate-90' : ''}`} />
                    </button>
                )}
            </div>
        </section>
    );
}