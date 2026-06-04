import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import WellBeingHeader from '../components/WellBeingHeader';
import CategoriesSection from '../components/CategoriesSection';
import SessionCard from '../components/SessionCard';
import { useNativeApp } from '@/context/NativeAppContext';
import { useGetLiveSessionsQuery } from '@/store/live-sessions/api/live-sessions-api';
import { MEDIA_URL } from '@/config/api';
import panditImg from '@/assets/listen/pandit.png';

export default function WellBeingPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const navigate = useNavigate();

    const { data: sessionsData } = useGetLiveSessionsQuery(undefined);
    const liveSessions = Array.isArray(sessionsData?.data?.livesessions) ? sessionsData.data.livesessions : [];

    return (
        <div className="flex flex-col pb-8" style={{ paddingTop: isNativeApp ? statusBarHeight + 40 : 60 }}>
            <WellBeingHeader />

            {liveSessions.length > 0 && (
                <div className="px-5 mt-2 mb-2">
                    {liveSessions.map((session: any) => (
                        <SessionCard
                            key={session.id}
                            title={session.title}
                            image={`${MEDIA_URL}/${session.thumbnail}`}
                            author={session.author?.user?.name ?? t('wellBeing.unknown')}
                            authorRole={session.author?.role ?? ''}
                            authorAvatar={session.author?.user?.image ? `${MEDIA_URL}/${session.author.user.image}` : panditImg}
                            listenersCount={session.listener_count ?? 0}
                            duration={session.duration_formatted ?? session.duration ?? 0}
                            isLive
                            onClick={() => navigate(`/well-being/live`, { state: { session, type: 'live' } })}
                        />
                    ))}
                </div>
            )}

            <CategoriesSection />
        </div>
    );
}
