import { Sunrise, Sunset, Moon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SunMoonData {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
}

interface SunMoonCardProps {
    data: SunMoonData;
}

export default function SunMoonCard({ data }: SunMoonCardProps) {
    const { t } = useTranslation();
    return (
        <div
            className="rounded-[20px] p-4 mb-4 shadow-[0_4px_12px_rgba(83,5,52,0.18)]"
            style={{
                background: 'linear-gradient(90deg, #530534 0%, #D25200 100%)',
            }}
        >
            <div className="grid grid-cols-4 gap-2">
                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Sunrise size={24} className="text-[#C48F40] stroke-[1.5]" />
                    <span className="text-[14px] font-[400] text-white">
                        {t('tools.panchang.sunMoon.sunrise')}
                    </span>
                    <span className="text-[12px] font-[400] text-white/85">{data.sunrise}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Sunset size={24} className="text-[#C48F40] stroke-[1.5]" />
                    <span className="text-[14px] font-[400] text-white">
                        {t('tools.panchang.sunMoon.sunset')}
                    </span>
                    <span className="text-[12px] font-[400] text-white/85">{data.sunset}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Moon size={24} className="text-[#C48F40] stroke-[1.5]" />
                    <span className="text-[14px] font-[400] text-white">
                        {t('tools.panchang.sunMoon.moonrise')}
                    </span>
                    <span className="text-[12px] font-[400] text-white/85">{data.moonrise}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Moon size={24} className="text-[#C48F40] stroke-[1.5]" />
                    <span className="text-[14px] font-[400] text-white">
                        {t('tools.panchang.sunMoon.moonset')}
                    </span>
                    <span className="text-[12px] font-[400] text-white/85">{data.moonset}</span>
                </div>
            </div>
        </div>
    );
}
