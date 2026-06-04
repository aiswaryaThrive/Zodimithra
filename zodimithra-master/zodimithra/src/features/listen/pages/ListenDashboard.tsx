import { useNavigate } from 'react-router-dom';
import FeaturedLiveCard from '../components/FeaturedLiveCard';
import ListenCategoryCard from '../components/ListenCategoryCard';
import { GlobalLoader } from '@/components/common/GlobalLoader';

// Assets for Featured Live Card
import discoverImg from '@/assets/listen/discover.png';
import panditImg from '@/assets/listen/pandit.png';
import { useGetListenCategoriesQuery } from '@/store/listen/api/listen-api';
import { useGetLiveSessionsQuery } from '@/store/live-sessions/api/live-sessions-api';
import { MEDIA_URL } from '@/config/api';
import { useNativeApp } from '@/context/NativeAppContext';


export default function ListenDashboard() {
  const navigate = useNavigate();
  const { data: categoriesData, isLoading } = useGetListenCategoriesQuery();
  const { data: liveSessionsData } = useGetLiveSessionsQuery();
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const categories = categoriesData?.data || [];
  const featuredSession = liveSessionsData?.data?.livesessions?.[0];

  return (
    <div className="flex flex-col pb-6" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
      <header className="flex flex-col gap-1 px-5 pt-8 pb-5">
        <p className="text-[17px] font-bold text-accent-primary leading-tight">Listen</p>
        <p className="text-xs font-light text-text-secondary mt-0.5">Discover peace through sacred sounds</p>
      </header>

      {featuredSession ? (
        <div onClick={() => { navigate(`/well-being/live/${featuredSession.id}`, { state: { session: featuredSession, type: 'live' } }) }}>
          <FeaturedLiveCard
            title={featuredSession.title}
            image={featuredSession.thumbnail ? `${MEDIA_URL}/${featuredSession.thumbnail}` : discoverImg}
            author={featuredSession.author?.user?.name ?? 'Unknown'}
            authorRole={featuredSession.author?.role ?? ''}
            authorAvatar={featuredSession.author?.user?.image ? `${MEDIA_URL}/${featuredSession.author.user.image}` : panditImg}
            listenersCount={featuredSession.listener_count?.toString() || "0"}
            duration={featuredSession.duration ? `${featuredSession.duration} min` : "—"}
          />
        </div>
      ) : (
        <div onClick={() => { navigate("/well-being/live") }}>
          <FeaturedLiveCard
            title="Evening Meditation & Chanting"
            image={discoverImg}
            author="Pandit Sharma"
            authorRole="Vedic Scholar"
            authorAvatar={panditImg}
            listenersCount="0"
            duration="45 min"
          />
        </div>
      )}


      <div className="flex flex-col gap-1 px-5 mb-5">
        <p className="text-[17px] font-bold text-accent-primary leading-tight">Explore more Categories</p>
        <p className="text-xs font-light text-text-secondary mt-0.5">Find your perfect spiritual journey</p>
      </div>

      <div className="px-5 grid grid-cols-2 gap-4">
        {isLoading ? (
          <div className="col-span-2 py-10 flex justify-center">
            <GlobalLoader fullScreen={false} />
          </div>
        ) : categories.map((cat: any) => (
          <ListenCategoryCard
            key={cat.id}
            title={cat.name}
            subtitle={cat.item_label || `${cat.item_count}+ items`}
            image={cat.image ? `${MEDIA_URL}/${cat.image}` : ""}
            item_count={cat.item_count}
            onClick={() => navigate(`/listen/${cat.slug}`)}
          />
        ))}
      </div>
    </div>
  );
}
