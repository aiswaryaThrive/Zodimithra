import React from 'react';
import type { RoomConfig } from './VastuCompassConfig';
import { useTranslation } from 'react-i18next';

interface VastuDirectionGuideProps {
    activeRoom: RoomConfig;
}

export default function VastuDirectionGuide({ activeRoom }: VastuDirectionGuideProps) {
    const { t } = useTranslation();

    return (
        <div className="rounded-[12px] p-[16px_20px] border border-[#EBE6E0] mb-4 mx-auto" style={{ width: '348px', maxWidth: '100%' }}>
            <div className="flex items-center gap-[5px] mb-[10px]">
                <span className="font-heading font-semibold text-[12.5px] leading-[15px] tracking-[0.2px] text-black">
                    ✦ Direction Guide — {activeRoom.label}
                </span>
            </div>

            <div className="flex flex-col">
                {/* Auspicious */}
                <div className="flex items-center justify-between py-[8px_0px_8px] min-h-[41px]">
                    <span className="font-heading font-semibold text-[10.9px] leading-[13px] text-[#27500A] flex items-center gap-1">
                        ✓ Auspicious
                    </span>
                    <span className="font-sans font-normal text-[10.1px] leading-[15px] text-black text-right max-w-[160px]">
                        {activeRoom.auspicious.map(r => `${r.min}° – ${r.max}° (${r.label})`).join(', ')}
                    </span>
                </div>

                {/* Neutral */}
                <div className="flex items-center justify-between py-[8px] min-h-[31px]">
                    <span className="font-heading font-semibold text-[11.6px] leading-[14px] text-[#854F0B] flex items-center gap-1">
                        ~ Neutral
                    </span>
                    <span className="font-sans font-normal text-[10px] leading-[15px] text-black text-right max-w-[160px]">
                        {activeRoom.neutral.map(r => `${r.min}° – ${r.max}° (${r.label})`).join(', ')}
                    </span>
                </div>

                {/* Avoid */}
                <div className="flex items-center justify-between py-[8px] min-h-[31px]">
                    <span className="font-heading font-semibold text-[11.6px] leading-[14px] text-[#A32D2D] flex items-center gap-1">
                        ✕ Avoid
                    </span>
                    <span className="font-sans font-normal text-[10.1px] leading-[15px] text-black text-right max-w-[160px]">
                        {activeRoom.avoid.map(r => `${r.min}° – ${r.max}°`).join(', ')}
                    </span>
                </div>

                {/* Summary Boxes */}
                <div className="flex items-center justify-center gap-[6px] pt-[8px] mt-[4px]">
                    <div className="flex-1 bg-[#EAF3DE] rounded-[6px] p-[5px_4px] flex items-center justify-center min-h-[22px]">
                        <span className="font-heading font-semibold text-[9.7px] leading-[12px] text-[#27500A] text-center">
                            {activeRoom.auspicious.map(r => r.label).join(' · ')}
                        </span>
                    </div>
                    <div className="flex-1 bg-[#FAEEDA] rounded-[6px] p-[5px_4px] flex items-center justify-center min-h-[22px]">
                        <span className="font-heading font-semibold text-[8.9px] leading-[11px] text-[#633806] text-center">
                            {activeRoom.neutral.map(r => r.label).join(' · ')}
                        </span>
                    </div>
                    <div className="flex-1 bg-[#FCEBEB] rounded-[6px] p-[5px_4px] flex items-center justify-center min-h-[22px]">
                        <span className="font-heading font-semibold text-[9.7px] leading-[12px] text-[#791F1F] text-center">
                            {activeRoom.avoid.map(r => r.label).join(' · ')}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
