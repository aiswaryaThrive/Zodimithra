import { useTranslation } from 'react-i18next';

interface VastuAboutProps {
    description: string | null;
}

export default function VastuAbout({ description }: VastuAboutProps) {
    const { t } = useTranslation();
    return (
        <div className="mb-6 flex flex-col gap-2">
            <h3 className="text-[18px] font-heading font-bold text-[#2A0B07]">
                {t('vastu.detail.about')}
            </h3>
            <p className="text-[14px] font-sans font-medium text-[#824E30] leading-relaxed">
                {description}
            </p>
        </div>
    );
}
