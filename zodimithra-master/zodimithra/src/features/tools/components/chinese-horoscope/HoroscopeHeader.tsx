import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HoroscopeHeader() {
    const navigate = useNavigate();

    return (
        <header className="flex items-center gap-2 px-2 pt-6 pb-2">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center p-2"
            >
                <ChevronLeft size={30} className="text-[#BDB09F] stroke-[2]" />
            </button>
            <p className="text-[17px] font-[700] text-text-primary leading-tight">Chinese Horoscope</p>
        </header>
    );
}
