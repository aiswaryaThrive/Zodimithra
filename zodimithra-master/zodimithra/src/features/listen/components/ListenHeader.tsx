import { useNativeApp } from '@/context/NativeAppContext';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ListenHeaderProps {
    title: string;
    subtitle: string;
}

export default function ListenHeader({ title, subtitle }: ListenHeaderProps) {
    const navigate = useNavigate();
    const { isNativeApp, statusBarHeight } = useNativeApp()

    return (
        <header className="flex items-center gap-4 px-5 pt-6 pb-5 w-full fixed top-0 z-50 bg-bg-primary" style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
            <button
                onClick={() => navigate(-1)}
                className="flex items-center justify-center -ml-2 shrink-0"
            >
                <ChevronLeft size={30} className="text-[#BCAAA0] stroke-[1.5]" />
            </button>
            <div className="flex flex-col">
                <p className="text-[17px] font-bold text-accent-primary leading-tight">
                    {title}
                </p>
                <p className="text-xs font-light text-accent-primary mt-0.5">
                    {subtitle}
                </p>
            </div>
        </header>
    );
}
