import { useState } from 'react';
import { useGetChartQuery } from "@/store/calendar/api/calendar-api";
import { useTranslation } from "react-i18next";

interface NavamsaChartCardProps {
    datetime: string;
    latitude: string;
    longitude: string;
    hasCoords: boolean;
}

export default function NavamsaChartCard({ datetime, latitude, longitude, hasCoords }: NavamsaChartCardProps) {
    const { t, i18n } = useTranslation();
    const [chartType, setChartType] = useState<'north-indian' | 'south-indian'>('south-indian');

    const { data: chartData, isLoading } = useGetChartQuery(
        {
            datetime,
            coordinates: `${latitude},${longitude}`,
            ayanamsa: 1,
            chart_type: 'navamsa',
            chart_style: chartType,
            lang: (i18n.language || 'en').split('-')[0]
        },
        { skip: !hasCoords }
    );

    return (
        <div className="flex flex-col mb-4">
            <p className="text-[16px] font-semibold  text-text-primary px-5 mb-4">{t('tools.freeKundli.navamsaChart.title')}</p>

            <div className="flex gap-2 px-5 mb-5">
                <button
                    onClick={() => setChartType('north-indian')}
                    className={`flex-1 py-3 rounded-full font-medium text-[15px]  ${chartType === 'north-indian'
                        ? 'bg-[#2a0c06] text-[#fff2e0]'
                        : 'bg-[#ececec] text-[#251916]'
                        }`}
                >
                    {t('tools.freeKundli.navamsaChart.northIndian')}
                </button>
                <button
                    onClick={() => setChartType('south-indian')}
                    className={`flex-1 py-3 rounded-full font-medium text-[15px] transition-colors ${chartType === 'south-indian'
                       ? 'bg-[#2a0c06] text-[#fff2e0]'
                        : 'bg-[#ececec] text-[#251916]'
                        }`}
                >
                    {t('tools.freeKundli.navamsaChart.southIndian')}
                </button>
            </div>

            <div className="px-5">
                <div className="bg-[#fff2e7] border border-[#eccb08] rounded-[24px] p-6 shadow-[0_2px_10px_rgba(187,138,105,0.10)] flex flex-col items-center justify-center min-h-[300px]">
                    {isLoading ? (
                        <div className="text-sm text-[#8C7A6B]">{t('tools.freeKundli.navamsaChart.loading')}</div>
                    ) : chartData?.svg ? (
                        <div
                            className="w-full flex items-center  justify-center [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-w-[400px]"
                            dangerouslySetInnerHTML={{ __html: chartData.svg }}
                        />
                    ) : (
                        <div className="text-sm text-[#8C7A6B]">{t('tools.freeKundli.navamsaChart.unavailable')}</div>
                    )}
                </div>
            </div>
        </div>
    );
}
