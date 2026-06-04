import type { PanchangResponse } from "@/types/calendar/calendar-types";
import { useTranslation } from "react-i18next";

interface KundliPanchangDetailsCardProps {
    panchangData?: PanchangResponse['data'];
    targetDate: Date;
}

export default function KundliPanchangDetailsCard({ panchangData, targetDate }: KundliPanchangDetailsCardProps) {
    const { t } = useTranslation();
    const getActiveItem = (items?: any[], targetDateInput: Date = new Date()) => {
        if (!items || items.length === 0) return undefined;
        const targetTime = targetDateInput.getTime();
        const active = items.find((item: any) => {
            if (!item.start || !item.end) return false;
            const start = new Date(item.start).getTime();
            const end = new Date(item.end).getTime();
            return start <= targetTime && targetTime <= end;
        });
        return active || items[0]; // fallback to first item if none active
    };

    const activeTithi = getActiveItem(panchangData?.tithi, targetDate);
    const activeKarana = getActiveItem(panchangData?.karana, targetDate);
    const activeNakshatra = getActiveItem(panchangData?.nakshatra, targetDate);
    const activeYoga = getActiveItem(panchangData?.yoga, targetDate);

    const details = [
        { label: t('tools.freeKundli.panchangDetails.tithi'), value: activeTithi ? `${activeTithi.name}` : '-' },
        { label: t('tools.freeKundli.panchangDetails.karan'), value: activeKarana?.name || '-' },
        { label: t('tools.freeKundli.panchangDetails.yog'), value: activeYoga ? `${activeYoga.name}` : '-' },
        { label: t('tools.freeKundli.panchangDetails.nakshatra'), value: activeNakshatra ? `${activeNakshatra.name}` : '-' },
    ];

    return (
        <div className="bg-[#fff2e7] border border-[#F3CA06] rounded-[16px] p-5 mb-4 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex flex-col">
            <p className="text-[16px] font-medium  text-text-primary mb-2">{t('tools.freeKundli.panchangDetails.title')}</p>

            <div className="flex flex-col rounded-[12px] bg-transparent overflow-hidden">
                {details.map((detail, index) => (
                    <div
                        key={index}
                        className={`flex items-center justify-between p-2 ${index !== details.length - 1 ? 'border-b border-[#F3CA06]' : ''}`}
                    >
                        <span className="text-[14px] text-[#2A0B07] font-normal">{detail.label}</span>
                        <span className="text-[12px] font-normal text-text-primary text-right">{detail.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
