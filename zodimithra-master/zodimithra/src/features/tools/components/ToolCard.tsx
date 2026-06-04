import type { ReactNode } from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ToolCardProps {
    icon: ReactNode | string;
    label: string;
    isPremium?: boolean;
    path?: string;
}

export default function ToolCard({ icon, label, isPremium, path }: ToolCardProps) {
    const navigate = useNavigate();
    return (
        <div className="relative flex flex-col border border-[#DCC6A0] items-center justify-center p-2 h-24 overflow-hidden bg-[#FCF9F7] rounded-[1rem] shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)] hover:bg-white/80 transition-colors cursor-pointer"
            onClick={() => {
                if (path) {
                    navigate(path);
                }
            }}
        >
            {isPremium && (
                <div className="absolute top-0 left-0 w-11 h-11 flex items-start justify-start p-[7px] bg-[#ebdcd1] rounded-br-full z-0">
                    <Star size={17} fill="#ce9e54" className="text-[#ce9e54]" strokeWidth={1} />
                </div>
            )}

            <div className="mb-2 font-light z-10 flex items-center justify-center h-8">
                {typeof icon === 'string' ? (
                    <img src={icon} alt={label} className="w-8 h-8 object-contain" />
                ) : (
                    <div className="text-[#312c2a]">{icon}</div>
                )}
            </div>

            <span className="text-xs sm:text-[11px] font-medium text-text-primary text-center leading-tight px-1 z-10">
                {label}
            </span>
        </div>
    );
}
