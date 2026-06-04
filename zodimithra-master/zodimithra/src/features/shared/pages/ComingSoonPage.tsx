import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Sparkles, Moon, Star } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';

export default function ComingSoonPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const location = useLocation();
    const featureName: string = (location.state as any)?.feature || 'This Feature';
    const { statusBarHeight } = useNativeApp();

    return (
        <div className="flex flex-col h-screen bg-bg-primary overflow-y-hidden" style={{ paddingTop: statusBarHeight, overflowY: "hidden" }}>
            {/* Header */}
            <header className="flex items-center justify-center bg-bg-primary px-5 py-4 z-50 fixed top-0" style={{ paddingTop: statusBarHeight }}>
                <button
                    onClick={() => navigate(-1)}
                    className="absolute left-3 flex items-center justify-center p-2"
                >
                    <ChevronLeft size={30} className="text-[#BCAAA0] stroke-[1.5]" />
                </button>
                {/* <p className="text-[16px] font-[600] text-[#855940]">{featureName}</p> */}
            </header>

            {/* Body */}
            <div className="flex flex-1 flex-col items-center justify-center px-8 pb-28 text-center">
                {/* Icon cluster */}
                <div className="relative mb-10 flex items-center justify-center">
                    <div className="w-[110px] h-[110px] rounded-full bg-[#F2E9E1] flex items-center justify-center shadow-[0_8px_30px_rgba(187,138,105,0.15)]">
                        <Moon size={48} className="text-[#855940]" strokeWidth={1.5} />
                    </div>
                    <Star
                        size={18}
                        className="absolute top-0 right-0 text-[#D4A56A]"
                        fill="#D4A56A"
                        strokeWidth={0}
                    />
                    <Sparkles
                        size={20}
                        className="absolute bottom-1 left-0 text-[#C4956A]"
                        strokeWidth={1.5}
                    />
                    <Star
                        size={12}
                        className="absolute top-3 left-2 text-[#D4A56A]"
                        fill="#D4A56A"
                        strokeWidth={0}
                    />
                </div>

                {/* Text */}
                <h1 className="text-[24px] font-serif font-bold text-[#2B1B12] mb-3 leading-snug">
                    Coming Soon
                </h1>
                <p className="text-[14px] text-[#5C4B3E] font-light leading-relaxed max-w-[260px]">
                    We're crafting something magical. <span className="font-medium text-[#855940]">{featureName}</span> will be available soon.
                </p>

                {/* Divider dots */}
                {/* <div className="flex gap-2 mt-8 mb-8">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4A56A]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C4956A]/50" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C4956A]/30" />
                </div> */}

                {/* Back button */}
                <button
                    onClick={() => navigate(-1)}
                    className="h-[46px] px-10 mt-10 rounded-[14px] bg-[#855940] text-[#F5EEE6] text-[15px] font-semibold shadow-md active:scale-95 transition-transform"
                >
                    Go Back
                </button>
            </div>
        </div>
    );
}
