import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import SessionCard from '../components/SessionCard';
import { useGetLiveSessionsQuery } from '@/store/live-sessions/api/live-sessions-api';
import panditImg from '@/assets/listen/pandit.png';
import { MEDIA_URL } from '@/config/api';
import { formatStartDate, getStartInBadge } from '@/utils/common-utils';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';

export default function LiveSessionsPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const astrologerId = searchParams.get('astrologer_id');
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const { data: allSessionsData, isLoading: loadingAll } = useGetLiveSessionsQuery(
        astrologerId ? { astrologer_id: astrologerId } : undefined
    );
    const liveSessions = Array.isArray(allSessionsData?.data?.livesessions) ? allSessionsData.data.livesessions : [];
    const upcomingSessions = Array.isArray(allSessionsData?.data?.upcomingsessios) ? allSessionsData.data.upcomingsessios : [];

    return (
        <div className="flex flex-col pb-8 bg-[#f5ece4] min-h-screen" style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 80 }}>
            <AppBar
                title={t('wellBeing.liveSessionsPage.title')}
                subtitle={t('wellBeing.liveSessionsPage.subtitle')}
                showBackButton
            />

            {/* Live Sessions */}
            <div className="px-5">
                {loadingAll ? (
                    <div className="py-10 flex justify-center">
                        <GlobalLoader fullScreen={false} />
                    </div>
                ) : liveSessions.length === 0 ? (
                    <p className="text-center text-sm text-accent-primary py-6">{t('wellBeing.liveSessionsPage.noLiveSessions')}</p>
                ) : (
                    liveSessions.map((session: any) => (
                        <SessionCard
                            key={session.id}
                            title={session.title}
                            image={`${MEDIA_URL}/${session.thumbnail}`}
                            author={session.author?.user?.name ?? 'Unknown'}
                            authorRole={session.author?.role ?? ''}
                            authorAvatar={session.author?.user?.image ? `${MEDIA_URL}/${session.author.user.image}` : panditImg}
                            listenersCount={session.listener_count ?? 0}
                            duration={session.duration_formatted ?? session.duration ?? 0}
                            isLive
                            onClick={() => navigate(`/well-being/live/${session.id}`, { state: { session, type: 'live' } })}
                        />
                    ))
                )}
            </div>

            {/* Upcoming Sessions */}
            <div className="px-5 mt-6 mb-4">
                <p className="text-[19.8px] font-semibold text-[#2A0B07] leading-[22px] font-inter">
                    {t('wellBeing.liveSessionsPage.upcomingTitle')}
                </p>
                {/* <p className="text-xs font-light text-[#2A0B07]/60 mt-1">
                    {t('wellBeing.liveSessionsPage.upcomingSubtitle')}
                </p> */}
            </div>

            <div className="px-5">
                {loadingAll ? (
                    <div className="py-10 flex justify-center">
                        <GlobalLoader fullScreen={false} />
                    </div>
                ) : upcomingSessions.length === 0 ? (
                    <p className="text-center text-sm text-accent-primary py-6">{t('wellBeing.liveSessionsPage.noUpcomingSessions')}</p>
                ) : (
                    upcomingSessions.map((session: any) => (
                        <SessionCard
                            key={session.id}
                            title={session.title}
                            image={`${MEDIA_URL}/${session.thumbnail}`}
                            author={session.author?.user?.name ?? 'Unknown'}
                            authorRole={session.author?.role ?? ''}
                            authorAvatar={session.author?.user?.image ? `${MEDIA_URL}/${session.author.user.image}` : panditImg}
                            startDateText={formatStartDate(session.start_time)}
                            startInBadgeText={getStartInBadge(session.start_time)}
                            duration={session.duration_formatted ?? session.duration ?? 0}
                            onClick={() => navigate(`/well-being/live/${session.id}`, { state: { session, type: 'upcoming' } })}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
