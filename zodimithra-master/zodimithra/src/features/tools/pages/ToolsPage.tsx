import { useEffect } from 'react';
import ToolsHeader from '../components/ToolsHeader';
import MystifySection from '../components/MystifySection';
import ToolsTabsSection from '../components/ToolsTabsSection';
import { useNativeApp } from '@/context/NativeAppContext';

export default function ToolsPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { statusBarHeight, isNativeApp } = useNativeApp();
    return (
        <div className="flex flex-col pb-8" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 60 }}>
            <ToolsHeader />
            <MystifySection />
            <ToolsTabsSection />
        </div>
    );
}
