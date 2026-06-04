import { ChevronLeft, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ChatRoomHeaderProps {
    name: string;
    subtitle: string;
    isOnline?: boolean;
}

export default function ChatRoomHeader({ name, subtitle, isOnline }: ChatRoomHeaderProps) {
    const navigate = useNavigate();

    return (
        <header className="flex items-center justify-between sticky top-0 px-3 pt-6 pb-4 bg-gradient-to-r from-[#ebe0d4] to-[#e8d9cc] sticky top-0 z-10 border-b border-[#e8ded3]/60 shadow-[0_2px_10px_rgba(187,138,105,0.03)]">
            <div className="flex items-center">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center p-2 rounded-full hover:bg-black/5"
                >
                    <ChevronLeft size={28} className="text-[#8C7A6B] stroke-[2]" />
                </button>

                <div className="flex items-center gap-3 ml-1">
                    <div className="relative">
                        <div className="w-[42px] h-[42px] bg-[#d1d5db] rounded-xl s flex items-center justify-center shadow-sm">
                            <span className="opacity-0">42</span>
                        </div>
                        {isOnline && (
                            <div className="absolute bottom-0 right-0 w-[14px] h-[14px] bg-[#21C55D] border-[2px] border-[#F5ECE4] rounded-full translate-x-0.5 translate-y-0.5"></div>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[16px] font-bold text-text-primary leading-none mb-1">{name}</span>
                        <span className="text-[12px] text-[#A29489] leading-none">{subtitle}</span>
                    </div>
                </div>
            </div>

            <button className="flex items-center justify-center p-3 mr-2 rounded-full hover:bg-black/5 transition-colors">
                <Phone size={22} className="text-accent-primary stroke-[2]" />
            </button>
        </header>
    );
}
