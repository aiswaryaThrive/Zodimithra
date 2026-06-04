import { useTranslation } from 'react-i18next';
import type { DhyanaBgMusic } from "@/types/well-being/dhyana-types";

interface BackgroundMusicGridProps {
    options: DhyanaBgMusic[];
    selected: number | null;
    onChange: (id: number) => void;
}

export default function BackgroundMusicGrid({ options, selected, onChange }: BackgroundMusicGridProps) {
    const { t } = useTranslation();
    const getEmoji = (name: string) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('rain')) return '🌧️';
        if (lowerName.includes('ocean')) return '🌊';
        if (lowerName.includes('forest') || lowerName.includes('birds')) return '🌳';
        if (lowerName.includes('bamboo') || lowerName.includes('flute')) return '🎋';
        if (lowerName.includes('singing') || lowerName.includes('bowls')) return '🔔';
        if (lowerName.includes('om') || lowerName.includes('chanting')) return '🕉️';
        return '🎵';
    };

    return (
        <div className="px-4 mt-8 ">
            <p className="text-[16px] font-heading font-semibold text-[#2A0B07] mb-3">{t('dhyana.labels.backgroundMusic')}</p>
            <div className="grid grid-cols-3 gap-2">
                {options.map((opt) => (
                    <div
                        key={opt.id}
                        onClick={() => onChange(opt.id)}
                        className={`flex flex-col items-center justify-center gap-2 h-[89px] rounded-[12px] transition-all duration-200 cursor-pointer border ${selected === opt.id
                            ? 'bg-[#EBB863]/20 border-[#DDAB2C] border-[2px]'
                            : 'bg-white border-transparent shadow-[0_4px_20px_-4px_rgba(54,47,43,0.08)]'
                            }`}
                    >
                        <span className="text-[24px] leading-tight">
                            {getEmoji(opt.name)}
                        </span>
                        <span className="text-[11px] font-sans font-light leading-tight text-center text-[#2A0B07] px-1">
                            {opt.name}
                        </span>
                    </div>

                ))}
            </div>
        </div>
    );
}
