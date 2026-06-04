import { useTranslation } from 'react-i18next';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import VastuCard from './VastuCard';

interface VastuGridProps {
    vastus: any[];
    isLoading: boolean;
}

export default function VastuGrid({ vastus, isLoading }: VastuGridProps) {
    const { t } = useTranslation();
    if (isLoading) {
        return (
            <div className="col-span-2 py-10 flex justify-center">
                <GlobalLoader fullScreen={false} />
            </div>
        );
    }

    if (vastus.length === 0) {
        return (
            <div className="text-center py-12 text-[#846b5a]">
                <p>{t('vastu.list.noServicesAvailable')}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4">
            {vastus.map((vastu: any) => (
                <VastuCard key={vastu.id} vastu={vastu} />
            ))}
        </div>
    );
}
