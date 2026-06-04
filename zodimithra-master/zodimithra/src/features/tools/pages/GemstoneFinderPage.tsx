import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';
import AppBar from '@/features/shared/components/AppBar';
import gemstoneImg from '@/assets/profile/gemstone.png';
import GemstoneFinderForm from '../components/gemstone-finder/GemstoneFinderForm';
import { Search } from 'lucide-react';
import { toast } from 'react-toastify';

export default function GemstoneFinderPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const [dateOfBirth, setDateOfBirth] = useState('');
    const [timeOfBirth, setTimeOfBirth] = useState('');
    const [placeOfBirth, setPlaceOfBirth] = useState('');
    const [locationCoords, setLocationCoords] = useState('');
    const [gender, setGender] = useState<'male' | 'female'>('female');

    const isValid = !!dateOfBirth && !!timeOfBirth && !!locationCoords;

    const handleFindGemstone = () => {
        if (!isValid) {
            toast.error(t('tools.gemstoneFinder.validation.fillDetails'));
            return;
        }
        navigate('/tools/gemstone-finder/results', {
            state: {
                dateOfBirth,
                timeOfBirth,
                placeOfBirth,
                locationCoords,
                gender
            }
        });
    };

    return (
        <div
            className="flex flex-col min-h-screen pb-10"
            style={{
                paddingTop: isNativeApp ? statusBarHeight + 60 : 80,
                backgroundColor: '#F8F8F8',
            }}
        >
            <AppBar
                title={t('tools.toolsPage.tools.gemstoneFinder')}
                subtitle={t('tools.gemstoneFinder.subtitle')}
                showBackButton
                rounded={false}
                shadow={false}
                onBack={() => navigate(-1)}
                image={gemstoneImg}
                imageClassName="w-16 h-16 top-[10px] right-[10px] opacity-20"
                rightChildren={
                    <button className="w-10 h-10 rounded-full bg-[#ECECEC]/80 flex items-center justify-center text-[#2A0B07] active:scale-95 transition-all shadow-sm">
                        <Search size={20} strokeWidth={2.5} />
                    </button>
                }
            />

            <div className="px-4 flex flex-col items-center gap-6 flex-1">
                <GemstoneFinderForm
                    dateOfBirth={dateOfBirth}
                    setDateOfBirth={setDateOfBirth}
                    timeOfBirth={timeOfBirth}
                    setTimeOfBirth={setTimeOfBirth}
                    placeOfBirth={placeOfBirth}
                    setPlaceOfBirth={setPlaceOfBirth}
                    locationCoords={locationCoords}
                    setLocationCoords={setLocationCoords}
                    gender={gender}
                    setGender={setGender}
                />

                <div className="w-full pb-[10px] flex flex-col items-center justify-end">
                    <button 
                        onClick={handleFindGemstone}
                        disabled={!isValid}
                        className="w-full h-[52px] bg-[#2A0B07] rounded-[20px] flex items-center justify-center text-[#ECECEC] font-poppins font-bold text-[14px] leading-[20px] active:scale-95 transition-transform disabled:opacity-40 disabled:pointer-events-none"
                    >
                        {t('tools.gemstoneFinder.findGemstone')}
                    </button>
                </div>
            </div>
        </div>
    );
}
