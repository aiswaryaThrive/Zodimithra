import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, X } from 'lucide-react';
import { useGenerateShubhDinMutation } from '@/store/tools/api/tools-api';
import { useNativeApp } from '@/context/NativeAppContext';

import { GlobalLoader } from '@/components/common/GlobalLoader';
import griha from '@/assets/tools/occasions/griha-pravesh.png';
import bhoomi from '@/assets/tools/occasions/bhoomi-pujan.png';
import property from '@/assets/tools/occasions/property-purchase.png';
import renovation from '@/assets/tools/occasions/renovation-start.png';
import vehicle from '@/assets/tools/occasions/vehicle-purchase.png';
import gold from '@/assets/tools/occasions/gold-jewelry.png';
import investment from '@/assets/tools/occasions/investment-trading.png';
import shop from '@/assets/tools/occasions/shop-office-inauguration.png';
import venture from '@/assets/tools/occasions/new-venture-start.png';
import salary from '@/assets/tools/occasions/first-salary.png';
import vivah from '@/assets/tools/occasions/vivah-wedding.png';
import engagement from '@/assets/tools/occasions/engagement.png';
import namkaran from '@/assets/tools/occasions/namkaran.png';
import vidyarambh from '@/assets/tools/occasions/vidyarambh.png';
import WellbeingBg from "@/assets/love-calculator/lovecalculatorback.png";
import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from 'react-i18next';


const OCCASIONS = [
    { image: griha, key: 'grihaPravesh', apiLabel: 'Griha Pravesh' },
    { image: bhoomi, key: 'bhoomiPujan', apiLabel: 'Bhoomi Pujan' },
    { image: property, key: 'propertyPurchase', apiLabel: 'Property Purchase' },
    { image: renovation, key: 'renovationStart', apiLabel: 'Renovation Start' },
    { image: vehicle, key: 'vehiclePurchase', apiLabel: 'Vehicle Purchase' },
    { image: gold, key: 'goldJewelry', apiLabel: 'Gold & Jewelry' },
    { image: investment, key: 'investmentTrading', apiLabel: 'Investment & Trading' },
    { image: shop, key: 'shopOfficeInauguration', apiLabel: 'Shop/Office Inauguration' },
    { image: venture, key: 'newVentureStart', apiLabel: 'New Venture Start' },
    { image: salary, key: 'firstSalaryDealing', apiLabel: 'First Salary/Dealing' },
    { image: vivah, key: 'vivahWedding', apiLabel: 'Vivah (Wedding)' },
    { image: engagement, key: 'engagement', apiLabel: 'Engagement' },
    { image: namkaran, key: 'namkaran', apiLabel: 'Namkaran' },
    { image: vidyarambh, key: 'vidyarambh', apiLabel: 'Vidyarambh' },
];

export default function ShubhDinFinderPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [selected, setSelected] = useState('');
    const [error, setError] = useState('');
    const [generateShubhDin, { isLoading }] = useGenerateShubhDinMutation();

    const handleCancelSearch = () => {
        setIsSearching(false);
        setSearchQuery('');
    };

    const filteredOccasions = searchQuery.trim()
        ? OCCASIONS.filter((o) => {
            const label = t(`calendar.shubhDin.occasions.${o.key}`);
            const normalizedQuery = searchQuery.toLowerCase().trim();
            return (
                label.toLowerCase().includes(normalizedQuery) ||
                o.key.toLowerCase().includes(normalizedQuery)
            );
        })
        : OCCASIONS;

    const handleFind = async () => {
        setError('');
        try {
            const occasion = OCCASIONS.find((item) => item.key === selected)?.apiLabel ?? selected;
            const lang = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
            const result = await generateShubhDin({ occasion, lang }).unwrap();
            navigate('/tools/shubh-din/results', {
                state: { dates: result.dates, occasion },
            });
        } catch (err) {
            const msg =
                (err as { data?: { message?: string } })?.data?.message ??
                t('calendar.shubhDin.genericError');
            setError(msg);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight : 0 }}>
            {/* Gradient header */}
            {/* <div
                className="px-4 pt-10 pb-6 flex flex-col gap-3 sticky top-0 z-20"
                style={{ background: 'linear-gradient(159.59deg, #683F27 0%, rgba(104,63,39,0.8) 100%)' }}
            >
                <button onClick={() => navigate(-1)} className="flex items-center gap-1 opacity-80 w-fit">
                    <ChevronLeft size={20} className="text-[#F8F5F1]" />
                    <span className="text-[#F8F5F1] text-[14px]">Back</span>
                </button>
                <div className="flex items-center gap-3">

                    <img src={calendarIcon} alt="Calendar" width={24} height={24} />
                    <p className="text-[#F8F5F1] text-[24px] font-extrabold  leading-8">
                        Shubh Din Finder
                    </p>
                </div>
                <p className="text-[#F8F5F1] opacity-80 text-[14px] leading-5">
                    Select an occasion to find auspicious dates
                </p>
            </div> */}

            {
                !isSearching ?
                    (<AppBar
                        title={t('calendar.shubhDin.title')}
                        subtitle={t('calendar.shubhDin.title2')}
                        showBackButton={true}
                        image={WellbeingBg}
                        backTo="/"
                        imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
                        rightChildren={
                            <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center"
                                onClick={() => setIsSearching(true)}
                            >
                                <Search size={15} className="text-[#301F17]" />
                            </button>
                        }
                    />) :
                    (
                        <header
                            className="px-2 pt-4 pb-2 flex items-center justify-between fixed bg-bg-primary top-0 z-50 w-full border-b border-white/10"
                            style={{ paddingTop: isNativeApp ? statusBarHeight : 20 }}
                        >
                            <div className="flex-1 px-4 flex items-center gap-3 animate-in fade-in slide-in-from-right-2">
                                <div className="flex-1 relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2A0B07]/60" size={18} />
                                    <input
                                        autoFocus
                                        type="text"
                                        placeholder={t('calendar.shubhDin.searchPlaceholder')}
                                        className="w-full bg-white border-none rounded-full py-2.5 pl-10 pr-4 text-sm text-[#2A0B07] placeholder:text-[#2A0B07]/50 focus:ring-1 focus:ring-[#2A0B07]/40 outline-none"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    {searchQuery && (
                                        <button
                                            onClick={() => setSearchQuery('')}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2A0B07]/60"
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                                <button
                                    onClick={handleCancelSearch}
                                    className="text-sm font-semibold text-[#2A0B07] shrink-0"
                                >
                                    {t('calendar.shubhDin.cancel')}
                                </button>
                            </div>
                        </header>
                    )

            }

            {/* Occasions list */}
            {isLoading ? (
                <div className="flex-1 flex items-center justify-center">
                    <GlobalLoader fullScreen={false} size={128} />
                </div>
            ) : (
                <div className="flex-1 px-2 pt-19 flex flex-col gap-4">
                    <div className="bg-white rounded-[16px] border border-[rgba(224,217,209,0.6)] overflow-hidden">
                        {filteredOccasions.length > 0 ? filteredOccasions.map((item, i) => (
                            <button
                                key={item.key}
                                onClick={() => setSelected(item.key)}
                                className={`w-full flex items-center gap-3 px-4 h-[54px] transition-colors ${selected === item.key ? 'bg-[rgba(104,63,39,0.05)]' : ''
                                    } ${i < filteredOccasions.length - 1 ? 'border-b border-[#EFE5D5]' : ''}`}
                            >
                                <div className="w-4 h-4 rounded-full border border-[#683F27] flex items-center justify-center shrink-0">
                                    {selected === item.key && (
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#683F27]" />
                                    )}
                                </div>
                                <img src={item.image} alt={t(`calendar.shubhDin.occasions.${item.key}`)} className="w-4 h-4 object-contain shrink-0" />
                                <span className="text-[14px] font-medium text-[#2C1911]">{t(`calendar.shubhDin.occasions.${item.key}`)}</span>
                            </button>
                        )) : (
                            <div className="flex flex-col items-center justify-center py-10 gap-2">
                                <Search size={24} className="text-[#c9b99a]" />
                                <p className="text-[13px] text-[#9C8578]">
                                    {t('calendar.shubhDin.noOccasionsMatch', { searchQuery })}
                                </p>
                            </div>
                        )}
                    </div>

                    {error ? (
                        <p className="text-red-500 text-[13px] text-center px-2">{error}</p>
                    ) : null}

                    <button
                        disabled={!selected || isLoading}
                        onClick={handleFind}
                        className="w-full h-[48px] rounded-[14px] bg-[#2A0B07] text-[#F8F5F1] text-[15px] font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] transition-all"
                    >
                        <span><Sparkles className='text-white' size={20} /></span>
                        {t('calendar.shubhDin.findShubhDin')}
                    </button>
                </div>
            )}
        </div>
    );
}
