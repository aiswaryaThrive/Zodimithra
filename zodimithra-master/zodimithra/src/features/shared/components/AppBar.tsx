import React, { type ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';

export interface AppBarProps {
    image?: string;
    /**
     * Tailwind classes applied to the background <img>. Use this to set per-page
     * size, position, and opacity (e.g. "w-48 h-32 -top-2 -right-4 opacity-15").
     * Defaults to "w-36 h-36 -top-[20px] -right-[35px] opacity-10".
     */
    imageClassName?: string;
    title?: string;
    subtitle?: string;
    rightChildren?: ReactNode;
    showBackButton?: boolean;
    onBack?: () => void;
    backTo?: string;
    rounded?: boolean;
    shadow?: boolean;
}

export default function AppBar({
    image,
    imageClassName = 'w-36 h-36 -top-[20px] -right-[35px] opacity-10',
    title,
    subtitle,
    rightChildren,
    showBackButton,
    onBack,
    backTo,
    rounded = true,
    shadow = true,
}: AppBarProps) {
    const navigate = useNavigate();
    // Use your existing Native App context for dynamic status bar spacing
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else if (backTo) {
            navigate(backTo);
        } else {
            navigate(-1);
        }
    };

    return (
        <header
            className={`px-5  fixed top-0 w-full z-50 bg-[#2D110D] overflow-hidden pb-4 ${rounded ? 'rounded-b-[12px]' : ''} ${shadow ? 'shadow-lg shadow-black/50' : ''}`}
            style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}
        >
            {/* Right Corner Background Image */}
            {image && (
                <img
                    src={image}
                    alt=""
                    className={`absolute pointer-events-none ${imageClassName}`}
                />
            )}

            <div className="flex justify-between items-center relative z-10">

                {/* Left Side: Back Button & Text Content */}
                <div className="flex items-center gap-1">
                    {showBackButton && (
                        <button
                            onClick={handleBack}
                            className="text-[#BDB09F] p-1 -ml-2 rounded-full hover:bg-white/10 transition-colors"
                        >
                            <ChevronLeft size={28} strokeWidth={2} />
                        </button>
                    )}

                    <div className="flex flex-col justify-center">
                        {title && (
                            <p className="text-md tracking-wide font-semibold text-[#FFC227] m-0 leading-tight">
                                {title}
                            </p>
                        )}
                        {subtitle && (
                            <p className="text-xs text-[#EBB863]/70 font-light mt-0.5">
                                {subtitle}
                            </p>
                        )}
                    </div>
                </div>

                {/* Right Side: Action Buttons / Custom Components */}
                {rightChildren && (
                    <div className="flex items-center gap-3 ml-4">
                        {rightChildren}
                    </div>
                )}
            </div>
        </header>
    );
}