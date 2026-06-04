import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useTranslation } from 'react-i18next';
import NumerologyCard from './NumerologyCard';

interface NumerologyGridProps {
    services: any[];
    isLoading: boolean;
}

export default function NumerologyGrid({ services, isLoading }: NumerologyGridProps) {
    const { t } = useTranslation();
    if (isLoading) {
        return (
            <div className="py-10 flex justify-center">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    if (services.length === 0) {
        return (
            <div className="text-center py-12 text-[#846b5a]">
                <p>{t('numerology.messages.noServices')}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {services.map((service: any) => (
                <NumerologyCard key={service.id} service={service} />
            ))}
        </div>
    );
}
