import { useState, useEffect } from 'react';
import { ChevronLeft, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGetMangalDoshMutation } from '@/store/tools/api/tools-api';
import MangalDoshForm from '../components/mangal-dosh/MangalDoshForm';
import type { MangalDoshFormData } from '../components/mangal-dosh/MangalDoshForm';
import MangalDoshResult from '../components/mangal-dosh/MangalDoshResult';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/love-calculator/lovecalculatorback.png";


function getBrowserTimezone(): string {
    const offsetMin = new Date().getTimezoneOffset();
    const sign = offsetMin <= 0 ? '+' : '-';
    const abs = Math.abs(offsetMin);
    const hh = String(Math.floor(abs / 60)).padStart(2, '0');
    const mm = String(abs % 60).padStart(2, '0');
    return `${sign}${hh}:${mm}`;
}

const MangalDoshPage = () => {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [getMangalDosh, { isLoading }] = useGetMangalDoshMutation();
    const [resultData, setResultData] = useState<any>(null);
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (form: MangalDoshFormData) => {
        try {
            setErrorMsg('');
            if (!form.locationCoords) {
                setErrorMsg(t('tools.mangalDoshPage.locationError'));
                return;
            }
            const [latitude, longitude] = form.locationCoords.split(',').map(Number);
            const res = await getMangalDosh({
                datetime: `${form.date}T${form.time}:00`,
                latitude,
                longitude,
                timezone: getBrowserTimezone(),
            }).unwrap();
            setResultData(res);
        } catch (error: any) {
            setErrorMsg(error?.data?.message || t('tools.mangalDoshPage.genericError'));
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 80 }}>
            <AppBar
                title={t('tools.mangalDoshPage.title')}
                subtitle={t('tools.mangalDosh.title2')}
                showBackButton={true}
                image={CalendarBg}
            // backTo="/"
            // rightChildren={
            //     <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
            //         <Search size={18} className="text-[#301F17]" />
            //     </button>
            // }
            />

            <MangalDoshForm onSubmit={handleSubmit} isLoading={isLoading} errorMsg={errorMsg} />

            {resultData && <MangalDoshResult data={resultData} />}
        </div>
    );
};

export default MangalDoshPage;
