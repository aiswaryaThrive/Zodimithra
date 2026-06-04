import type { ReactNode } from 'react';

interface CategoryCardProps {
    title: string;
    icon?: string;
    bgImage?: string;
}

export default function CategoryCard({ title, icon, bgImage }: CategoryCardProps) {
    return (
        <div className="relative w-full h-[90px] rounded-[12px] bg-[#fcf9f7] overflow-hidden cursor-pointer group mb-4 border border-[#DCC6A0] shadow-sm">
            {/* Background Image/Gradient */}
            {bgImage ? (
                <img
                    src={bgImage}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover scale-[2] transition-transform duration-500 z-0"
                />
            ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-[#e7dac7] to-[#d6c2a8] z-0" />
            )}

            {/* White overlay to lighten the image and improve text contrast */}
            <div className="absolute inset-0 bg-white/50 z-10" />

            {/* Content centered */}
            <div className="absolute inset-0 flex items-center justify-center gap-2.5 z-20">
                {
                    icon ? (
                        <img src={icon} alt={title} className="w-6 h-6" />
                    ) : (
                        <div className="text-text-primary">
                            {icon}
                        </div>
                    )
                }
                <span className="text-[16px] font-bold text-text-primary">
                    {title}
                </span>
            </div>
        </div>
    );
}
