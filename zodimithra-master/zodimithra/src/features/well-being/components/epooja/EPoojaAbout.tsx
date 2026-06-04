import { useTranslation } from 'react-i18next';

interface EPoojaAboutProps {
    description: string | null;
}

export default function EPoojaAbout({ description }: EPoojaAboutProps) {
    const { t } = useTranslation();
    return (
        <div className="mb-6">
            <h3 className="text-text-primary font-semibold tracking-wide  font-extralight text-md mb-2">
                {t('epooja.detail.about')}
            </h3>
            <p className="text-text-tertiary font-medium text-sm leading-relaxed">
                {description}
            </p>
        </div>
    );
}
