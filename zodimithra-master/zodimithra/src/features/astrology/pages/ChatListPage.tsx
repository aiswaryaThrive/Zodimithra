import AppBar from '@/features/shared/components/AppBar';
import ChatFilters from '../components/chat/ChatFilters';
import ChatListItems from '../components/chat/ChatListItems';
import { useState, useEffect } from 'react';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import profileHeaderBg from '@/assets/profile/profilepage.png';

export default function ChatListPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState('All');
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (showPayments === false) {
        return null;
    }

    return (
        <div className="flex flex-col bg-[#F5ECE4] min-h-screen" style={{ paddingTop: isNativeApp ? statusBarHeight + 75 : 120 }}>
            <AppBar
                title={t('astrology.chatList.title')}
                showBackButton={true}
                image={profileHeaderBg}
            />
            <div className="mt-2">
                <ChatFilters selected={selectedCategory} onSelect={setSelectedCategory} />
            </div>

            <div className="flex-1 rounded-t-[32px] overflow-hidden bg-gradient-to-b from-[#F5ECE4] to-[#f0e8e0]">
                <ChatListItems />
            </div>
        </div>
    );
}
