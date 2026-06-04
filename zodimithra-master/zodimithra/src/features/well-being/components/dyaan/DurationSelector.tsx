import { useTranslation } from 'react-i18next';

interface DurationSelectorProps {
    durations: number[];
    selected: number;
    onChange: (duration: number) => void;
}

export default function DurationSelector({ durations, selected, onChange }: DurationSelectorProps) {
    const { t } = useTranslation();
    return (
        <div className="px-4 mt-8">
            <p className="text-[16px] font-heading font-semibold text-[#2A0B07] mb-3">{t('dhyana.labels.duration')}</p>
            <div className="flex flex-wrap gap-2">
                {durations.map((d) => (
                    <button
                        key={d}
                        onClick={() => onChange(d)}
                        className={`px-4 h-[36px] rounded-full text-[14px] font-sans font-medium transition-all duration-200 flex items-center justify-center ${selected === d
                            ? 'bg-[#EBB863] text-[#2A0B07] shadow-[0_4px_20px_-4px_rgba(221,171,44,0.3)]'
                            : 'bg-[#ECECEC] text-[#2A0B07]'
                            }`}
                    >
                        {d} {t('dhyana.labels.min')}
                    </button>
                ))}
            </div>
        </div>
    );
}
