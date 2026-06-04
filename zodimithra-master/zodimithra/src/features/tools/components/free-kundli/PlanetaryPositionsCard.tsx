import { useGetPlanetPositionQuery } from "@/store/calendar/api/calendar-api";
import { useTranslation } from "react-i18next";

interface PlanetaryPositionsCardProps {
    datetime: string;
    latitude: string;
    longitude: string;
    hasCoords: boolean;
}

export default function PlanetaryPositionsCard({ datetime, latitude, longitude, hasCoords }: PlanetaryPositionsCardProps) {
    const { t, i18n } = useTranslation();
    const { data: planetsData, isLoading } = useGetPlanetPositionQuery(
        {
            datetime,
            coordinates: `${latitude},${longitude}`,
            ayanamsa: 1,
            lang: (i18n.language || 'en').split('-')[0]
        },
        { skip: !hasCoords }
    );

    const formatDegreesToDMS = (decimalDegrees: number): string => {
        const degrees = Math.floor(decimalDegrees);
        const totalMinutes = (decimalDegrees - degrees) * 60;
        const minutes = Math.floor(totalMinutes);
        const seconds = Math.round((totalMinutes - minutes) * 60);
        return `${degrees}°${minutes}'${seconds}"`;
    };

    const planetsList = planetsData?.planet_position || [];

    return (
        <div className="flex flex-col mb-8 px-5">
            <p className="text-[16px] font-semibold  text-text-primary  mb-4">{t('tools.freeKundli.planetaryPositions.title')}</p>

            <div className="bg-[#fcf9f7] rounded-[16px] shadow-[0_2px_10px_rgba(187,138,105,0.10)] overflow-hidden border border-[#f2cb00] min-h-[200px]">

                {/* Header */}
                <div className="grid grid-cols-3 bg-[#f2ca02] px-4 py-3  border border-[#f2ca02]">
                    <span className="text-[14px] font-medium text-[#431f10] tracking-[0.1em]  uppercase">{t('tools.freeKundli.planetaryPositions.planet')}</span>
                    <span className="text-[14px] font-medium text-[#431f10] tracking-[0.1em]  uppercase text-center ml-2">{t('tools.freeKundli.planetaryPositions.sign')}</span>
                    <span className="text-[14px] font-medium text-[#431f10] tracking-[0.1em]  uppercase text-right">{t('tools.freeKundli.planetaryPositions.degree')}</span>
                </div>

                {/* Rows */}
                <div className="flex flex-col">
                    {isLoading ? (
                        <div className="flex items-center justify-center p-8 text-sm text-[#8C7A6B]">{t('tools.freeKundli.planetaryPositions.loading')}</div>
                    ) : planetsList.length > 0 ? (
                        planetsList.map((row: any, idx: number) => (
                            <div
                                key={idx}
                                className={`grid grid-cols-3 px-4 py-2.5  ${idx !== planetsList.length - 1 ? 'border-b border-[#f2cb00]' : ''
                                    }`}
                            >
                                <span className="text-[14px] text-text-primary font-light">
                                    {row.name} {row.is_retrograde ? '(R)' : ''}
                                </span>
                                <span className="text-[14px] text-text-primary font-light text-center">{row.rasi?.name || '-'}</span>
                                <span className="text-[14px] text-text-primary font-light text-right font-medium tracking-wide">
                                    {formatDegreesToDMS(row.degree)}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="flex items-center justify-center p-8 text-sm text-[#8C7A6B]">{t('tools.freeKundli.planetaryPositions.unavailable')}</div>
                    )}
                </div>
            </div>
        </div>
    );
}
