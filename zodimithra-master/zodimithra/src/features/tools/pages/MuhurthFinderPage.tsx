import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Infinity as InfinityIcon, Search } from 'lucide-react';
import PartnerInputCard from '../components/muhurth-finder/PartnerInputCard';
import { useNativeApp } from '@/context/NativeAppContext';
import AppBar from '@/features/shared/components/AppBar';
import loveCalcBg from '@/assets/love-calculator/lovecalculatorback.png';
import infinityIcon from '@/assets/love-calculator/infinity.png';
export default function MuhurthFinderPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const [partner1, setPartner1] = useState({
        name: '',
        gender: 'male' as 'male' | 'female' | '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
    });

    const [partner2, setPartner2] = useState({
        name: '',
        gender: 'female' as 'male' | 'female' | '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
    });

    const [errorMsg, setErrorMsg] = useState('');

    const handleConsult = () => {
        setErrorMsg('');

        if (!partner1.date || !partner1.time || !partner2.date || !partner2.time) {
            setErrorMsg(t('muhurth.errors.fillDateTime'));
            return;
        }
        if (!partner1.locationCoords || !partner2.locationCoords) {
            setErrorMsg(t('muhurth.errors.selectLocation'));
            return;
        }

        const formatDate = (d: string) => d ? d.split('-').reverse().join('/') : '';
        const formatTime = (t: string) => {
            if (!t) return '';
            const [h, m] = t.split(':').map(Number);
            const ampm = h >= 12 ? 'PM' : 'AM';
            return `${((h % 12) || 12).toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
        };

        const prefill =
            `${t('muhurth.prefill.greeting')}\n\n` +
            `${t('muhurth.prefill.partner', { num: 1, gender: t(`muhurth.labels.${partner1.gender}`), name: partner1.name, date: formatDate(partner1.date), time: formatTime(partner1.time), place: partner1.locationDisplay })}\n` +
            `${t('muhurth.prefill.partner', { num: 2, gender: t(`muhurth.labels.${partner2.gender}`), name: partner2.name, date: formatDate(partner2.date), time: formatTime(partner2.time), place: partner2.locationDisplay })}`;

        sessionStorage.setItem('muhurth_prefill', prefill);
        navigate('/astrology');
    };

    return (
        <div className="flex flex-col min-h-screen  pb-10 relative" style={{ paddingTop: isNativeApp ? statusBarHeight + 60 : 70 }}>
            <AppBar
                title={t('muhurth.title')}
                showBackButton
                onBack={() => navigate(-1)}
                image={loveCalcBg}
                 imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"

            />

            <div className="px-5 mt-2 flex flex-col gap-4 relative">

                {errorMsg && (
                    <div className="bg-red-50 text-red-500 text-sm p-3 rounded-xl border border-red-200 relative z-30">
                        {errorMsg}
                    </div>
                )}

                <PartnerInputCard
                    title={t('muhurth.partner1')}
                    data={partner1}
                    onChange={setPartner1}
                />

                 <div className="flex justify-center items-center">
                    <div className="w-10 h-10 rounded-full bg-[#2A0B07] flex items-center justify-center text-white shadow-sm transition-transform active:scale-95">
                        <img src={infinityIcon} alt="Infinity" className="w-[14px] h-[28px]" />
                    </div>
                </div>

                <PartnerInputCard
                    title={t('muhurth.partner2')}
                    data={partner2}
                    onChange={setPartner2}
                />

                <button
                    onClick={handleConsult}
                    disabled={!partner1.name || !partner2.name}
                    className={`mt-6 w-full h-[52px]  rounded-[20px] bg-[#2A0B07] text-white font-medium text-[14px] shadow-lg tracking-wider flex items-center justify-center  `}
                >
                    {t('muhurth.consult')}
                </button>

            </div>
        </div>
    );
}
