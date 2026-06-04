import type { User } from "@/types/auth/auth-types";
import type { PanchangResponse } from "@/types/calendar/calendar-types";
import { useTranslation } from "react-i18next";

interface BirthDetailsCardProps {
    user?: User | null;
    ayanamsha?: string;
    latitude?: string;
    longitude?: string;
    timezoneOffset?: string;
    panchangData?: PanchangResponse['data'];
}

export default function BirthDetailsCard({
    user,
    ayanamsha,
    latitude = '—',
    longitude = '—',
    timezoneOffset = '+5.5',
    panchangData
}: BirthDetailsCardProps) {
    const { t } = useTranslation();

    const formatTime = (timeStr?: string) => {
        if (!timeStr) return '-';
        try {
            const date = new Date(timeStr);
            if (isNaN(date.getTime())) return timeStr;
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } catch {
            return timeStr;
        }
    };

    const details = [
        { label: t('tools.freeKundli.birthDetails.name'), value: user?.name || '-' },
        { label: t('tools.freeKundli.birthDetails.date'), value: user?.date_of_birth || '-' },
        { label: t('tools.freeKundli.birthDetails.time'), value: user?.birth_time || '-' },
        { label: t('tools.freeKundli.birthDetails.place'), value: user?.birth_place || '-' },
        { label: t('tools.freeKundli.birthDetails.latitude'), value: latitude },
        { label: t('tools.freeKundli.birthDetails.longitude'), value: longitude },
        { label: t('tools.freeKundli.birthDetails.timezone'), value: timezoneOffset },
        { label: t('tools.freeKundli.birthDetails.sunrise'), value: formatTime(panchangData?.sunrise) },
        { label: t('tools.freeKundli.birthDetails.sunset'), value: formatTime(panchangData?.sunset) },
        { label: t('tools.freeKundli.birthDetails.ayanamsha'), value: ayanamsha || '-' },
    ];

    return (
        <div className="bg-[#fff2e7] border border-[#F3CA06] rounded-[16px] p-5 mb-4 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex flex-col">
            <p className="text-[16px] font-medium  text-text-primary mb-2">{t('tools.freeKundli.birthDetails.title')}</p>

            <div className="flex flex-col  rounded-[12px] bg-transparent overflow-hidden">
                {details.map((detail, index) => (
                    <div
                        key={index}
                        className={`flex items-center justify-between  p-2 ${index !== details.length - 1 ? 'border-b border-[#F3CA06]' : ''}`}
                    >
                        <span className="text-[14px] text-[#2A0B07] font-normal">{detail.label}</span>
                        <span className="text-[12px] font-normal text-text-primary text-right">{detail.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
