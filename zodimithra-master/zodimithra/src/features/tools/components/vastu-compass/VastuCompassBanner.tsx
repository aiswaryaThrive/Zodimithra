import React from 'react';
import { useTranslation } from 'react-i18next';

export default function VastuCompassBanner() {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col items-start p-[20px] gap-[5.2px] w-full max-w-[409px] min-h-[117px] bg-[linear-gradient(110.71deg,#3C2116_0%,#824E30_100%)] rounded-[16px] mb-6 shadow-lg">
            <h2 className="font-heading font-semibold text-[22px] leading-[28px] text-[#F8F5F1]">
                {t('tools.vastuCompassBanner.title')}
            </h2>
            <p className="font-sans font-normal text-[12px] leading-[20px] text-[#F8F5F1]/80">
                {t('tools.vastuCompassBanner.description')}
            </p>
        </div>
    );
}
