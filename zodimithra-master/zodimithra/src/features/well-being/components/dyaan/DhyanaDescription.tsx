import { useTranslation } from 'react-i18next';

interface DhyanaDescriptionProps {
    mode: 'guided' | 'unguided';
}

export default function DhyanaDescription({ mode }: DhyanaDescriptionProps) {
    const { t } = useTranslation();
    return (
        <div className="mx-4 mt-6 py-[14px] px-[18px] rounded-[16px] bg-white border-[0.8px] border-[#2A0B07]/40 flex flex-col items-start">
            <p className="text-[14px] text-[#757575] font-sans font-medium leading-[20px] text-left mb-[14px]">
                {t(`dhyana.description.${mode}`)}
            </p>
            <div className="flex gap-2 items-center">
                <div className="px-3 py-[3.3px] rounded-full text-[11px] font-sans font-medium text-[#2A0B07] bg-[#EBB863]">
                    {t('dhyana.labels.bgMusic')}
                </div>
                {
                    mode === "guided" && <div className="px-3 py-[3.3px] rounded-full text-[11px] font-sans font-medium text-[#2A0B07] bg-[#EBB863] ">
                        {t('dhyana.labels.vocalGuide')}
                    </div>
                }
            </div>
        </div>
    );
}
