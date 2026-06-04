import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';
import HomeIcon from '@/assets/common/home.svg';
import CalendarIcon from '@/assets/common/calendar.svg';
import ExploreIcon from '@/assets/common/explore.svg';
import WellbeingIcon from '@/assets/common/wellbeing.svg';
import AstrologyIcon from '@/assets/common/astrologer.svg';
import HomeActive from "@/assets/common/home-active.svg";
import CalendarActive from "@/assets/common/calendar-active.svg";
import AstrologyActive from "@/assets/common/astrologer-active.svg";
import ExploreActive from "@/assets/common/explore-active.svg";
import WellbeingActive from "@/assets/common/wellbeing-active.svg";

export default function BottomNav() {
    const location = useLocation();
    const { t } = useTranslation();
    const { showPayments } = useNativeApp();
    const [iconSize, setIconSize] = useState(window.innerWidth < 360 ? 14 : 20);

    useEffect(() => {
        const update = () => setIconSize(window.innerWidth < 360 ? 14 : 20);
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    const navItems = [
        { path: '/home', label: t('common.home'), icon: HomeIcon, isSvg: true, activeIcon: HomeActive },
        { path: '/calendar', label: t('common.calendar'), icon: CalendarIcon, isSvg: true, activeIcon: CalendarActive },
        { path: '/astrology', label: t('common.astrology'), icon: AstrologyIcon, isSvg: true, activeIcon: AstrologyActive },
        { path: '/tools', label: t('common.explore'), icon: ExploreIcon, isSvg: true, activeIcon: ExploreActive },
        { path: '/well-being', label: t('common.wellBeing'), icon: WellbeingIcon, isSvg: true, activeIcon: WellbeingActive },
    ].filter(item => {
        if (!showPayments && item.path === '/astrology') return false;
        return true;
    });

    return (
        <nav className="mx-2.5 mb-4 bg-bg-foreground rounded-full shadow-[0_4px_4px_rgba(0,0,0,0.4)] py-2 relative z-50 pointer-events-auto">
            <div className={`grid ${showPayments ? 'grid-cols-5' : 'grid-cols-4'} gap-1 w-full px-2 sm:px-4 pb-1`}>
                {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path);
                    const Icon = item.icon;
                    const ActiveIcon = item.activeIcon;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="flex min-w-0 flex-col items-center gap-1 text-center"
                        >
                            <img
                                src={isActive ? ActiveIcon : Icon as string}
                                alt={item.label}
                                style={{
                                    width: iconSize,
                                    height: iconSize,
                                    filter: isActive ? 'brightness(0) saturate(100%) invert(80%) sepia(59%) saturate(415%) hue-rotate(338deg) brightness(98%) contrast(89%)' : 'brightness(0) saturate(100%) invert(94%) sepia(1%) saturate(180%) hue-rotate(200deg) brightness(95%) contrast(90%)',
                                    WebkitFilter: isActive ? 'brightness(0) saturate(100%) invert(80%) sepia(59%) saturate(415%) hue-rotate(338deg) brightness(98%) contrast(89%)' : 'brightness(0) saturate(100%) invert(94%) sepia(1%) saturate(180%) hue-rotate(200deg) brightness(95%) contrast(90%)',
                                }}
                                className="transition-all duration-300 translate-y-1"
                            />

                            <span
                                className={`w-full px-0.5 text-[9px] leading-tight break-words font-sans transition-all duration-300 sm:text-[10px] ${isActive ? 'text-text-foreground font-semibold' : 'text-text-light font-medium'}`}
                            >
                                {item.label}
                            </span>

                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
