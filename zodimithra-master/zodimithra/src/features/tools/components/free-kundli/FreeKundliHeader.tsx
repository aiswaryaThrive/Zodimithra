import { useNativeApp } from '@/context/NativeAppContext';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FreeKundliHeader() {
    const navigate = useNavigate();
    const { isNativeApp, statusBarHeight } = useNativeApp()

    return (
        <header className="flex items-center gap-2 px-2 py-4 z-50  top-0 bg-bg-primary fixed w-full " style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
            <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center p-2"
            >
                <ChevronLeft size={30} className="text-[#BDB09F] stroke-[2]" />
            </button>
            <p className="text-[17px] font-[700] text-text-primary leading-tight">Free Kundli</p>
        </header>
    );
}
