import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from '@/assets/profile/vastu.png';

export default function YesOrNoPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const [question, setQuestion] = useState('');

  const handleSubmit = () => {
    if (!question.trim()) return;
    navigate('/home/daily-tarot/cards', { state: { mode: 'yes_or_no', question } });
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
        className="px-2 text-[#5A4B41] font-sans pb-32 overflow-x-hidden flex flex-col"
        style={{ paddingTop: isNativeApp ? statusBarHeight + 75 : 60 }}
      >
        <div className="px-4 pt-4">
          <p className="text-xl font-bold text-text-secondary mb-3">{t('tarot.options.yesOrNo.title')}</p>
          <p className="text-xs text-[#5D4037] mb-6">{t('tarot.options.yesOrNo.askQuestion')}</p>

          <input
            type="text"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder={t('tarot.options.yesOrNo.placeholder')}
            className="w-full bg-white border border-[#D4C5B5] rounded-xl px-4 py-4 text-sm text-text-primary placeholder:text-[#BDB09F] outline-none focus:border-[#7B4F3A] transition-colors"
          />
        </div>

        {/* Submit button */}
        <div className="fixed bottom-22 left-0 right-0 px-4 flex justify-center z-40">
          <button
            onClick={handleSubmit}
            disabled={!question.trim()}
            className="w-full max-w-[406px] h-[52px] bg-[#2A0B07] text-[#ECECEC] font-sans font-bold text-sm rounded-[20px] transition-opacity disabled:opacity-40 flex items-center justify-center"
          >
            {t('tarot.submit')}
          </button>
        </div>
      </main>
    </div>
  );
}
