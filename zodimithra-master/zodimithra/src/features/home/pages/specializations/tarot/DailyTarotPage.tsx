import React, { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import codiconImg from '@/assets/tarrot/codicon.png';
import yesOrNoImg from '@/assets/tarrot/yesorno.png';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from '@/assets/profile/vastu.png';

export default function DailyTarotPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const [selected, setSelected] = useState<string | null>(null);

  const options = [
    {
      id: 'card_of_day',
      icon: codiconImg,
      title: t('tarot.options.cardOfDay.title'),
      subtitle: t('tarot.options.cardOfDay.subtitle'),
    },
    {
      id: 'yes_or_no',
      icon: yesOrNoImg,
      title: t('tarot.options.yesOrNo.title'),
      subtitle: t('tarot.options.yesOrNo.subtitle'),
    },
  ];

  const handleSubmit = () => {
    if (!selected) return;
    if (selected === 'card_of_day') {
      try {
        const savedData = localStorage.getItem('tarot_daily_card');
        if (savedData) {
          const { date, result } = JSON.parse(savedData);
          if (date === new Date().toDateString() && result) {
            navigate('/home/daily-tarot/result', { state: result });
            return;
          }
        }
      } catch (e) {
        console.error('Error parsing tarot daily card from localStorage:', e);
      }
      navigate('/home/daily-tarot/cards', { state: { mode: 'card_of_day' } });
    } else {
      navigate('/home/daily-tarot/yes-or-no');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <AppBar
        title={t('tarot.header')}
        subtitle={t('tarot.subtitle')}
        image={WellbeingBg}
        showBackButton
      />

      <main
        className="px-2 text-[#5A4B41] overflow-x-hidden"
        style={{
          paddingTop: isNativeApp ? statusBarHeight + 55 : 60,
          paddingBottom: isNativeApp ? statusBarHeight + 90 : 90,
        }}
      >

        {/* Option cards */}
        <div className="flex flex-col items-center gap-[17px] pt-[14px]">
          {options.map(option => {
            const isSelected = selected === option.id;
            return (
              <div
                key={option.id}
                onClick={() => setSelected(option.id)}
                className={`w-full max-w-[409px] h-[326px] rounded-[18px] bg-gradient-to-b from-[#FAF8F6] to-[#EFE9E2] flex flex-col items-center justify-center p-[15px] pr-[52px] gap-[10px] cursor-pointer transition-all duration-200 shadow-[0px_2px_6px_0.2px_rgba(0,0,0,0.25)] ${isSelected
                  ? 'ring-2 ring-text-tertiary/50'
                  : ''
                  }`}
              >
                <div className="w-[98px] h-[98px] rounded-[12px] bg-[#ECC863] flex items-center justify-center">
                  <img src={option.icon} alt={option.title} className="w-16 h-16 object-contain" />
                </div>
                <div className="flex flex-col items-center gap-[3px] w-[284px]">
                  <p className="text-base font-semibold font-heading text-[#2A0B07] text-center leading-[19px]">{option.title}</p>
                  <p className="text-sm font-normal font-sans text-[#2A0B07] text-center leading-[20px]">
                    {option.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Submit button */}
        <div className="mt-5 w-full max-w-[409px] mx-auto px-4 pb-6 pt-3">
          <button
            onClick={handleSubmit}
            disabled={!selected}
            className="w-full bg-text-tertiary text-white font-semibold py-3.5 rounded-xl transition-opacity disabled:opacity-40"
          >
            {t('tarot.submit')}
          </button>
        </div>
      </main>
    </div>
  );
}
