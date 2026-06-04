import { MEDIA_URL } from '@/config/api';
import { useNativeApp } from '@/context/NativeAppContext';

interface ServiceCardProps {
    name: string;
    price: number | string;
    image?: string;
}

export default function ServiceCard({ name, price, image }: ServiceCardProps) {
    const { showPayments } = useNativeApp();

    return (
        <div className="bg-white rounded-lg p-3 mb-6 flex items-center gap-4 "
            style={{ boxShadow: '0 8px 20px rgba(107, 79, 59, 0.08), 0 2px 8px rgba(0, 0, 0, 0.02)' }}>
            {image && (
                <img
                    src={`${MEDIA_URL}/${image}`}
                    alt={name}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
            )}
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-text-primary text-[15px] leading-tight line-clamp-2">
                    {name}
                </p>
                {showPayments && (
                    <p className="text-[#683F27] font-bold text-sm mt-1">
                        ₹{Number(price).toLocaleString('en-IN')}
                    </p>
                )}
            </div>
        </div>
    );
}
