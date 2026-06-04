import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface VastuBenefitsProps {
    benefits: any[];
}

export default function VastuBenefits({ benefits }: VastuBenefitsProps) {
    const { t } = useTranslation();
    if (!benefits || benefits.length === 0) return null;

    return (
        <div className="mb-6 pb-4 flex flex-col gap-3">
            <h3 className="text-[18px] font-heading font-bold text-[#2A0B07]">
                {t('vastu.detail.benefits')}
            </h3>
            <div className="flex flex-col gap-3">
                {benefits.map((b: any, i: number) => (
                    <div key={i} className="flex gap-3 items-center">
                        <div className="w-6 h-6 bg-[#4A7D5B]/10 rounded-full flex items-center justify-center shrink-0">
                            {/* <CheckCircle2 size={14} className="text-[#4A7D5B]" /> */}
                            <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect y="2" width="20" height="20" rx="10" fill="#4A7D5B" fill-opacity="0.15" />
                                <g clip-path="url(#clip0_1_11107)">
                                    <path d="M14.9005 11C15.1289 12.1206 14.9662 13.2857 14.4395 14.3009C13.9128 15.3161 13.054 16.12 12.0063 16.5787C10.9586 17.0373 9.78536 17.1229 8.6822 16.8212C7.57904 16.5195 6.61265 15.8487 5.94419 14.9207C5.27573 13.9927 4.94561 12.8636 5.00888 11.7217C5.07215 10.5798 5.52499 9.49404 6.29188 8.64558C7.05876 7.79712 8.09334 7.23721 9.22308 7.05922C10.3528 6.88123 11.5094 7.09592 12.5 7.66749" stroke="#4A7D5B" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M8.5 11.5L10 13L15 8" stroke="#4A7D5B" stroke-linecap="round" stroke-linejoin="round" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_1_11107">
                                        <rect width="12" height="12" fill="white" transform="translate(4 6)" />
                                    </clipPath>
                                </defs>
                            </svg>

                        </div>
                        <span className="text-[14px] font-sans font-medium text-[#824E30] leading-snug">
                            {b.title}
                        </span>
                    </div>
                ))}
            </div>
        </div >
    );
}
