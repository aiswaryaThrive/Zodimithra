import { useTranslation } from 'react-i18next';

interface TimingsData {
    abhijeetMuhurat: string;
    guliKaal: string;
    rahuKaal: string;
    yamghantKaal: string;
}

interface AuspiciousTimesProps {
    data: TimingsData;
}

export default function AuspiciousTimesSection({ data }: AuspiciousTimesProps) {
    const { t } = useTranslation();
    return (
        <div
            className="rounded-[20px] p-4 mb-4 shadow-[0_2px_10px_rgba(187,138,105,0.08)] bg-[#EBB863]"
           
        >
            <p className="text-[18px] font-sans font-semibold text-[#3A2A1A] mb-3">
                {t('tools.panchang.auspiciousTimes.title')}
            </p>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FBF3E4] rounded-[12px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-[12px] font-[400] text-[#2A0B07]">
                        {t('tools.panchang.auspiciousTimes.abhijeetMuhurat')}
                    </span>
                    <span className="text-[10px] font-[400] text-[#2A0B07] tracking-wide">
                        {data.abhijeetMuhurat}
                    </span>
                </div>

                <div className="bg-[#FBF3E4] rounded-[10px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-[12px] font-[400] text-[#2A0B07]">
                        {t('tools.panchang.auspiciousTimes.guliKaal')}
                    </span>
                    <span className="text-[10px] font-[400] text-[#2A0B07] tracking-wide">
                        {data.guliKaal}
                    </span>
                </div>

                <div className="bg-[#FBF3E4] rounded-[10px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-[12px] font-[400] text-[#2A0B07]">
                        {t('tools.panchang.auspiciousTimes.rahuKaal')}
                    </span>
                    <span className="text-[10px] font-[400] text-[#2A0B07] tracking-wide">
                        {data.rahuKaal}
                    </span>
                </div>

                <div className="bg-[#FBF3E4] rounded-[10px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-[12px] font-[400] text-[#2A0B07]">
                        {t('tools.panchang.auspiciousTimes.yamghantKaal')}
                    </span>
                    <span className="text-[10px] font-[400] text-[#2A0B07] tracking-wide">
                        {data.yamghantKaal}
                    </span>
                </div>
            </div>
        </div>
    );
}
