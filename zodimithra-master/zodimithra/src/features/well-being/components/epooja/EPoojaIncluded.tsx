import { Sparkle, Sparkles } from "lucide-react";
import { useTranslation } from 'react-i18next';

interface EPoojaIncludedProps {
    includes: any[];
}

export default function EPoojaIncluded({ includes }: EPoojaIncludedProps) {
    const { t } = useTranslation();
    if (!includes || includes.length === 0) return null;

    return (
        <div className="">
            <h3 className="text-text-primary font-semibold tracking-wide  text-md mb-2">{t('epooja.detail.included')}</h3>
            <div className="bg-white rounded-xl p-5 space-y-4"
                style={{
                    boxShadow: '0 4px 20px rgba(107, 79, 59, 0.08), 0 2px 8px rgba(0, 0, 0, 0.02)'
                }}>
                {includes.map((inc: any, i: number) => (
                    <div key={i} className="flex gap-3 items-center">
                        <div className=" text-[#683F27]">
                            <Sparkle size={14} fill="#683F27" className="text-[#683F27]" />
                        </div>
                        <span className="text-sm text-text-primary font-medium leading-snug">{inc.title}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
