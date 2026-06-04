import { formatMinutesToDuration } from '@/utils/common-utils';
import { Clock, Phone, Video } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';

interface VastuInfoBarProps {
    duration: string | null;
    price: number;
}

export default function VastuInfoBar({ duration, price }: VastuInfoBarProps) {
    const { showPayments } = useNativeApp();

    return (
        <div className="mx-4 bg-[#EBB863] px-6 h-[48px] flex items-center justify-between rounded-b-[24px] shadow-sm">
            {duration && (
                <div className="flex items-center gap-2 text-[#2A0B07] text-[12px] font-sans font-medium">
                    <Clock size={16} />
                    <span>{formatMinutesToDuration(Number(duration))}</span>
                </div>
            )}
            <div className="flex items-center gap-2 text-[#2A0B07] text-[12px] font-sans font-medium">
                <Phone size={16} />
                <span>Video Call / Visit</span>
            </div>
            {showPayments ? (
                <div className="text-[14px] font-heading font-bold text-[#2A0B07]">
                    ₹{Number(price).toLocaleString('en-IN')}
                </div>
            ) : (
                <div />
            )}
        </div>
    );
}
