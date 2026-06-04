import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Gem, Sparkles, Heart, ShieldCheck, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';
import AppBar from '@/features/shared/components/AppBar';
import { useGetPlanetPositionQuery } from '@/store/calendar/api/calendar-api';
import gemstoneImg from '@/assets/profile/gemstone.png';
import { toWesternSign } from '@/utils/zodiac-mapping';

// Import gemstone assets dynamically
import rubyImg from '@/assets/gem/bermuse-ruby.png';
import blueSapphireImg from '@/assets/gem/blue-sapphire.png';
import emeraldImg from '@/assets/gem/natural-emarald.png';
import pearlImg from '@/assets/gem/natural-pearl.png';
import coralImg from '@/assets/gem/red-coral.png';
import whiteSapphireImg from '@/assets/gem/white-supphire.png';
import yellowSapphireImg from '@/assets/gem/yellow-sapphire.png';
import gemstoneBg from '@/assets/gem/bg.png';

interface Benefit {
    title: string;
    desc: string;
    bgClass: string;
    iconBgClass: string;
    iconColorClass: string;
    iconType: 'sparkles' | 'heart' | 'shield';
}

interface GemstoneConfig {
    gemstoneName: string;
    description: string;
    rulingPlanet: string;
    benefits: Benefit[];
    price: string;
    image: string;
}

// Map Western sign / Ascendant to Gemstone ID keys inside locales
const GEMSTONE_IDS: Record<string, string> = {
    Aries: 'redCoral',
    Scorpio: 'redCoral',
    Taurus: 'whiteSapphire',
    Libra: 'whiteSapphire',
    Gemini: 'naturalEmerald',
    Virgo: 'naturalEmerald',
    Cancer: 'naturalPearl',
    Leo: 'burmeseRuby',
    Sagittarius: 'yellowSapphire',
    Pisces: 'yellowSapphire',
    Capricorn: 'blueSapphire',
    Aquarius: 'blueSapphire'
};

// Static pricing and image metadata for gemstones
const GEMSTONE_METADATA: Record<string, { image: string; price: string }> = {
    redCoral: { image: coralImg, price: '₹18,999' },
    whiteSapphire: { image: whiteSapphireImg, price: '₹32,999' },
    naturalEmerald: { image: emeraldImg, price: '₹22,999' },
    naturalPearl: { image: pearlImg, price: '₹12,499' },
    burmeseRuby: { image: rubyImg, price: '₹24,999' },
    yellowSapphire: { image: yellowSapphireImg, price: '₹29,999' },
    blueSapphire: { image: blueSapphireImg, price: '₹36,999' }
};

export default function GemstoneResultPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    const { dateOfBirth, timeOfBirth, locationCoords } = location.state || {};

    // Format local datetime parameters into UTC split ISO format
    const datetimeIso = useMemo(() => {
        if (!dateOfBirth || !timeOfBirth) return '';
        try {
            const [year, month, day] = dateOfBirth.split('-').map(Number);
            
            // Parse time which can be in "HH:MM", "HH:MM AM", or "HH:MM PM" format
            let hours = 0;
            let minutes = 0;
            const timeClean = timeOfBirth.trim();
            const ampmMatch = timeClean.match(/(AM|PM)$/i);
            
            if (ampmMatch) {
                const ampm = ampmMatch[0].toUpperCase();
                const [timePart] = timeClean.split(' ');
                const [hStr, mStr] = timePart.split(':');
                let h = parseInt(hStr, 10);
                const m = parseInt(mStr, 10);
                if (ampm === 'AM' && h === 12) h = 0;
                if (ampm === 'PM' && h !== 12) h += 12;
                hours = h;
                minutes = m;
            } else {
                const [hStr, mStr] = timeClean.split(':');
                hours = parseInt(hStr, 10);
                minutes = parseInt(mStr, 10);
            }

            const d = new Date(year, month - 1, day, hours, minutes, 0);
            return d.toISOString().split('.')[0] + 'Z';
        } catch {
            return '';
        }
    }, [dateOfBirth, timeOfBirth]);

    const { data: planetsData, isLoading, error } = useGetPlanetPositionQuery(
        {
            datetime: datetimeIso,
            coordinates: locationCoords,
            ayanamsa: 1,
            lang: 'en' // standard names
        },
        { skip: !datetimeIso || !locationCoords }
    );

    // Redirect to form page if state variables are missing
    useEffect(() => {
        if (!location.state) {
            navigate('/tools/gemstone-finder');
        }
    }, [location.state, navigate]);

    // Compute gemstone recommendation based on Ascendant
    const gemstoneConfig = useMemo((): GemstoneConfig => {
        let gemstoneId = 'burmeseRuby';
        if (planetsData?.planet_position) {
            const ascendant = planetsData.planet_position.find((p: any) => p.name === 'Ascendant');
            const ascendantRasi = ascendant?.rasi?.name?.trim();
            const westernSign = toWesternSign(ascendantRasi);
            if (westernSign && GEMSTONE_IDS[westernSign]) {
                gemstoneId = GEMSTONE_IDS[westernSign];
            }
        }

        const name = t(`tools.gemstoneResult.gemstones.${gemstoneId}.name`);
        const rulingPlanet = t(`tools.gemstoneResult.gemstones.${gemstoneId}.rulingPlanet`);
        const description = t(`tools.gemstoneResult.gemstones.${gemstoneId}.description`);
        const benefitsList = t(`tools.gemstoneResult.gemstones.${gemstoneId}.benefits`, { returnObjects: true }) as any[];

        const metadata = GEMSTONE_METADATA[gemstoneId] || GEMSTONE_METADATA.burmeseRuby;

        const benefits = Array.isArray(benefitsList) ? benefitsList.map((b: any, idx: number) => {
            const iconTypes: ('sparkles' | 'heart' | 'shield')[] = ['sparkles', 'heart', 'shield'];
            return {
                title: b.title,
                desc: b.desc,
                bgClass: 'bg-white',
                iconBgClass: 'bg-[#F3A216]/15',
                iconColorClass: 'text-[#F3A216]',
                iconType: iconTypes[idx] || 'sparkles'
            };
        }) : [];

        return {
            gemstoneName: name,
            rulingPlanet,
            description,
            benefits,
            price: metadata.price,
            image: metadata.image
        };
    }, [planetsData, t]);

    const renderBenefitIcon = (type: 'sparkles' | 'heart' | 'shield', className: string) => {
        switch (type) {
            case 'sparkles':
                return <Sparkles size={18} className={className} strokeWidth={1.5} />;
            case 'heart':
                return <Heart size={18} className={className} strokeWidth={1.5} />;
            case 'shield':
                return <ShieldCheck size={18} className={className} strokeWidth={1.5} />;
        }
    };

    return (
        <div
            className="flex flex-col min-h-screen pb-10"
            style={{
                paddingTop: isNativeApp ? statusBarHeight + 60 : 80,
                backgroundColor: '#FDF6ED',
            }}
        >
            <AppBar
                title={t('tools.gemstoneResult.title')}
                subtitle={t('tools.gemstoneResult.subtitle')}
                showBackButton
                rounded={true}
                shadow={true}
                onBack={() => navigate('/tools/gemstone-finder')}
                image={gemstoneImg}
                imageClassName="w-16 h-16 top-[10px] right-[10px] opacity-20"
                rightChildren={
                    <button className="w-10 h-10 rounded-full bg-[#ECECEC]/80 flex items-center justify-center text-[#2A0B07] active:scale-95 transition-all shadow-sm">
                        <Search size={20} strokeWidth={2.5} />
                    </button>
                }
            />

            {isLoading ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 px-5">
                    <RefreshCw className="animate-spin text-[#F3A216]" size={40} />
                    <p className="text-[#2B1408] font-poppins font-medium text-[15px]">{t('tools.gemstoneResult.loading')}</p>
                </div>
            ) : error ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 px-5 text-center">
                    <p className="text-red-500 font-poppins font-medium text-[15px]">{t('tools.gemstoneResult.error')}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-2 bg-[#2B1408] text-white rounded-full text-xs font-poppins font-medium"
                    >
                        {t('tools.gemstoneResult.goBack')}
                    </button>
                </div>
            ) : (
                <div className="px-5 flex flex-col items-center flex-1 pb-10">
                    {/* Circle Image Wrapper */}
                    <div className="relative w-[280px] h-[280px] flex items-center justify-center mb-6">
                        {/* Background Dotted Circle Image */}
                        <img src={gemstoneBg} alt="Gemstone Circle Background" className="w-full h-full object-contain transform scale-[1.3]" />

                        {/* Gemstone Ring Image centered absolutely */}
                        <img
                            src={gemstoneConfig.image}
                            alt="Recommended Gemstone"
                            className="absolute w-[200px] h-[200px] object-contain z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        />
                    </div>

                    <p className="text-[#D19B45] font-poppins font-semibold text-[13px] tracking-[0.25em] uppercase mb-2">
                        {t('tools.gemstoneResult.recommended')}
                    </p>

                    <div className="flex flex-col items-center w-full">
                        <h2 className="text-[#2A0B07] font-sofia font-medium text-[32px] mb-6 text-center">
                            {gemstoneConfig.gemstoneName}
                        </h2>

                        <div className="flex flex-col items-start w-full gap-3 mb-6">
                            <div className="flex items-center gap-[8px]">
                                <Gem size={18} className="text-[#D19B45]" strokeWidth={2} />
                                <h3 className="text-[#2A0B07] font-poppins font-medium text-[16px]">
                                    {t('tools.gemstoneResult.aboutTitle')}
                                </h3>
                            </div>
                            <p className="text-[#1A1A1A] font-poppins font-normal text-[14px] leading-[24px]">
                                {gemstoneConfig.description}
                            </p>
                        </div>

                        {/* Benefits for You Section */}
                        <div className="flex flex-col items-start w-full gap-2">
                            <h3 className="text-[#2B1408] font-sofia font-normal text-[16px] mb-1">
                                {t('tools.gemstoneResult.benefitsTitle')}
                            </h3>

                            {gemstoneConfig.benefits.map((benefit, i) => (
                                <div key={i} className="w-full bg-white rounded-[12px] h-[60px] flex items-center px-3 gap-3 shadow-sm border border-[#F5F2F0]/20">
                                    <div className={`w-[34px] h-[34px] rounded-[8px] ${benefit.iconBgClass} flex items-center justify-center shrink-0`}>
                                        {renderBenefitIcon(benefit.iconType, benefit.iconColorClass)}
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <p className="text-[#2B1408] font-poppins font-normal text-[14px] leading-[20px]">
                                            {benefit.title}
                                        </p>
                                        <p className="text-[#64748B] font-poppins font-normal text-[10px] leading-[16px]">
                                            {benefit.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pricing & CTA Section */}
                        {showPayments && (
                            <div className="w-full bg-[#2B1408] rounded-[16px] p-[19px_15px] mt-8 flex flex-col gap-4 shadow-sm">
                                <div className="flex justify-between items-center w-full">
                                    <div className="flex flex-col items-start">
                                        <p className="text-[#EDBE5E] font-poppins font-normal text-[12px] leading-[16px]">
                                            {t('tools.gemstoneResult.startingAt')}
                                        </p>
                                        <p className="text-[#F3A216] font-sofia font-normal text-[30px] leading-[36px]">
                                            {gemstoneConfig.price}
                                        </p>
                                        <p className="text-[#EDBE5E] font-poppins font-normal text-[9px] leading-[16px] mt-1">
                                            {t('tools.gemstoneResult.certifiedShipping')}
                                        </p>
                                    </div>

                                    <div className="bg-[#F3A216]/15 rounded-full px-2.5 py-1.5 flex items-center gap-1.5 font-poppins">
                                        <ShieldCheck size={14} className="text-[#F3A216]" strokeWidth={1.5} />
                                        <span className="text-[#F3A216] font-normal text-[11px] leading-[16px]">
                                            {t('tools.gemstoneResult.authentic')}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-[8px] w-full mt-1">
                                    <button className="w-full bg-[#F3A216] rounded-full h-[48px] flex items-center justify-center text-[#2B1408] font-poppins font-medium text-[13px] active:scale-95 transition-transform">
                                        {t('tools.gemstoneResult.purchase')}
                                    </button>
                                    <button
                                        onClick={() => navigate('/astrology')}
                                        className="w-full bg-white border border-[#F3A216]/40 rounded-full h-[46px] flex items-center justify-center text-[#F3A216] font-poppins font-medium text-[12px] active:scale-95 transition-transform"
                                    >
                                        {t('tools.gemstoneResult.consult')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
