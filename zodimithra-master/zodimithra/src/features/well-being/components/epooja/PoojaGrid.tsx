import { useTranslation } from 'react-i18next';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import PoojaCard from './PoojaCard';

interface PoojaGridProps {
    poojas: any[];
    isLoading: boolean;
}

export default function PoojaGrid({ poojas, isLoading }: PoojaGridProps) {
    const { t } = useTranslation();

    if (isLoading) {
        return (
            <div className="col-span-2 py-10 flex justify-center">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    if (poojas.length === 0) {
        return (
            <div className="text-center py-12 text-[#846b5a]">
                <p>{t('epooja.list.noPoojasAvailable')}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4">
            {poojas.map((pooja: any) => (
                <PoojaCard key={pooja.id} pooja={pooja} />
            ))}
        </div>
    );
}