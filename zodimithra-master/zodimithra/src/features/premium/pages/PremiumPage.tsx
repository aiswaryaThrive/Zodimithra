import { Music, Video, ClipboardList } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import PremiumHeroCard from '../components/PremiumHeroCard';
import HoroscopeCard from '../components/HoroscopeCard';
import FeatureCard from '../components/FeatureCard';
import TestimonialCard from '../components/TestimonialCard';
import WellbeingComingSoon from '../components/WellbeingComingSoon';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-sans font-medium text-[10px] tracking-[1.4px] uppercase text-[#6b6157] px-5 pt-6 pb-2">
      {children}
    </p>
  );
}

// Inline SVG icons matching Figma
function TarotIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="2" width="8" height="11" rx="1.5" stroke="#6b6157" strokeWidth="1.2" />
      <rect x="7" y="6" width="8" height="11" rx="1.5" fill="#e0d4c2" stroke="#6b6157" strokeWidth="1.2" />
    </svg>
  );
}

function DhyanamIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 3a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="#6b6157" />
      <path d="M5 10c1.5-2 9.5-2 11 0" stroke="#6b6157" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7 10l1 5M13 10l-1 5M8 15h4" stroke="#6b6157" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function MuhurthamIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="9" width="3" height="8" rx="0.5" fill="#6b6157" />
      <rect x="8.5" y="6" width="3" height="11" rx="0.5" fill="#6b6157" />
      <rect x="14" y="9" width="3" height="8" rx="0.5" fill="#6b6157" />
      <path d="M2 18h16" stroke="#6b6157" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10 2l1.5 3H8.5L10 2z" fill="#6b6157" />
    </svg>
  );
}

export default function PremiumPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

  useEffect(() => {
    if (showPayments === false) {
      navigate('/home', { replace: true });
    }
  }, [showPayments, navigate]);

  if (showPayments === false) {
    return null;
  }

  const handleUpgrade = () => {
    navigate("/wallet/payment", { state: { amount: 249 } })
  };

  const featureGrid = [
    {
      icon: <TarotIcon />,
      title: t('premium.features.tarot.title'),
      description: t('premium.features.tarot.description'),
      badge: t('premium.features.tarot.badge'),
    },
    {
      icon: <Music size={16} className="text-[#6b6157]" />,
      title: t('premium.features.mantras.title'),
      description: t('premium.features.mantras.description'),
      badge: t('premium.features.mantras.badge'),
    },
    {
      icon: <DhyanamIcon />,
      title: t('premium.features.dhyanam.title'),
      description: t('premium.features.dhyanam.description'),
      badge: t('premium.features.dhyanam.badge'),
    },
    {
      icon: <MuhurthamIcon />,
      title: t('premium.features.muhurtham.title'),
      description: t('premium.features.muhurtham.description'),
      badge: t('premium.features.muhurtham.badge'),
    },
    {
      icon: <Video size={16} className="text-[#6b6157]" />,
      title: t('premium.features.liveSession.title'),
      description: t('premium.features.liveSession.description'),
      badge: t('premium.features.liveSession.badge'),
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(180deg, #ffeede 0%, #fff8e2 50%, #deebff 100%)',
        paddingTop: isNativeApp ? statusBarHeight + 70 : 90,
      }}
    >
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-32 pt-6 relative bg-gradient-to-b from-[#ffeedd] via-[#e0ecfd] to-[#e0ecfd]">
        <div className='w-full fixed top-0 z-50 bg-[#ffeedd]' style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}>
          <button
            onClick={() => navigate(-1)}
            className="pl-4 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-black/5 transition-colors"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.41358 6.4147L1.41418 11.4146M6.41358 6.4147L11.4142 11.4152M6.41358 6.4147L1.41418 1.41542M6.41358 6.4147L11.4142 1.41422" stroke="black" stroke-width="2" stroke-linecap="square" />
            </svg>
          </button>
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <div className="flex items-center gap-[226px]">
              <span className="font-sans font-medium text-[11px] tracking-[0.66px] text-[#6b6157]">
                {t('premium.topBar.brand')}
              </span>
              <span
                className="font-serif italic text-[13px] tracking-[0.66px]"
                style={{ color: '#8a6315' }}
              >
                ✦ {t('premium.topBar.title')}
              </span>
            </div>
          </div>
        </div>

        <div className="px-5 space-y-3">
          {/* Hero */}
          <PremiumHeroCard
            onUpgrade={handleUpgrade}
            badge={t('premium.hero.badge')}
            titleFirstLine={t('premium.hero.titleFirstLine')}
            titleSecondLine={t('premium.hero.titleSecondLine')}
            description={t('premium.hero.description')}
            pricePeriod={t('premium.hero.pricePeriod')}
            upgradeLabel={t('premium.hero.upgrade')}
          />

          {/* What's included */}
          <SectionLabel>{t('premium.sections.included')}</SectionLabel>
          <HoroscopeCard
            title={t('premium.horoscope.title')}
            description={t('premium.horoscope.description')}
            checkItems={[
              t('premium.horoscope.checkItems.monthly'),
              t('premium.horoscope.checkItems.yearly'),
              t('premium.horoscope.checkItems.report'),
            ]}
          />

          {/* Feature grid */}
          <div className="py-2 flex flex-col gap-2.5">
            {/* 2-column grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {featureGrid.map((f) => (
                <FeatureCard
                  key={f.title}
                  icon={f.icon}
                  title={f.title}
                  description={f.description}
                  badge={f.badge}
                />
              ))}
            </div>

            {/* Full-width card */}
            <div
              className="bg-[#faf8f5] rounded-2xl p-[16.8px] flex items-start gap-3"
              style={{ border: '1px solid #e0d4c2' }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#e0d4c2' }}
              >
                <ClipboardList size={16} className="text-[#6b6157]" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-serif text-[16px] leading-6 text-[#1a1714]">{t('premium.actionable.title')}</p>
                <p className="font-sans font-normal text-[11px] leading-[17.88px] text-[#6b6157]">
                  {t('premium.actionable.description')}
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <SectionLabel>{t('premium.sections.testimonials')}</SectionLabel>
          <TestimonialCard
            quote={t('premium.testimonial.quote')}
            author={t('premium.testimonial.author')}
          />

          {/* Well-being coming soon */}
          <div className="pt-2 pb-4">
            <WellbeingComingSoon
              label={t('premium.wellbeing.label')}
              title={t('premium.wellbeing.title')}
              description={t('premium.wellbeing.description')}
            />
          </div>
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-18 left-0 right-0 px-5 pb-8 pt-4 flex flex-col gap-0 bg-[#e0ecfd]" >
        <button
          onClick={handleUpgrade}
          className="w-full py-[14px] rounded-xl font-sans font-medium text-[13px] tracking-[1.04px] uppercase text-[#1a1510] active:scale-[0.98] transition-transform"
          style={{
            background: 'linear-gradient(137deg, #c49a2a 0%, #f0d080 50%, #c49a2a 100%)',
          }}
        >
          {t('premium.cta.upgrade')}
        </button>
        <button
          onClick={() => navigate(-1)}
          className="w-full py-3 text-center font-sans font-normal text-[12px] tracking-[0.3px] text-[#6b6157]"
        // style={{ borderBottom: '0.8px solid #6b6157' }}
        >
          {t('premium.cta.basic')}
        </button>
      </div>
    </div>
  );
}
