import React from 'react';
import { useTranslation } from 'react-i18next';

interface VastuTipCardProps {
    roomId: string;
    tip: string;
}

export default function VastuTipCard({ roomId, tip }: VastuTipCardProps) {
    const { t } = useTranslation();
    const localizedTip = t(`tools.vastuTips.${roomId}`, { defaultValue: tip });

    return (
        <div className="rounded-[12px] p-[16px_20px] mb-8 mx-auto flex flex-col gap-[9.4px]" style={{ width: '348px', maxWidth: '100%' }}>
            <p className="font-heading font-semibold text-black text-[13px] leading-[16px] tracking-[0.2px] flex items-center gap-2">
                <span className="text-[14px]">💡</span> {t('tools.vastuTipCard.title')}
            </p>
            <p className="font-sans font-normal text-black text-[11.1px] leading-[20px]">
                {localizedTip}
            </p>
        </div>
    );
}
