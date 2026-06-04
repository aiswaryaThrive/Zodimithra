import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import { Trans, useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from '@/assets/profile/vastu.png';
import tarotCardImg from '@/assets/tarrot/tarotcard.png';
import type { TarotDailyCardResponse, TarotYesNoResponse } from '@/types/home/tarot-types';

type Mode = 'card_of_day' | 'yes_or_no';

interface ResultState {
  mode: Mode;
  cardFrontImage: string;
  dailyResult?: TarotDailyCardResponse;
  yesNoResult?: TarotYesNoResponse;
}

const BENEFITS_KEYS: Array<{
  key: keyof Pick<TarotDailyCardResponse['response'], 'health' | 'relationship' | 'career' | 'finance'>;
  labelKey: string;
}> = [
  { key: 'health', labelKey: 'tarot.result.benefits.health' },
  { key: 'relationship', labelKey: 'tarot.result.benefits.relationship' },
  { key: 'career', labelKey: 'tarot.result.benefits.career' },
  { key: 'finance', labelKey: 'tarot.result.benefits.finance' },
];

const SPIN_DEG = 1260;
const SPIN_DURATION_MS = 3000;
const SPIN_DELAY_MS = 150;

const normalizeTarotCardKey = (cardName: string) =>
  cardName
    .toLowerCase()
    .replace(/^the\s+/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function TarotResultPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const location = useLocation();
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const state = location.state as ResultState | null;
  const mode: Mode = state?.mode ?? 'card_of_day';
  const dailyResult = state?.dailyResult ?? null;
  const yesNoResult = state?.yesNoResult ?? null;
  const cardFrontImage = state?.cardFrontImage ?? '';

  const [spinning, setSpinning] = useState(false);
  const [showName, setShowName] = useState(false);

  const getMeaningText = (meaning: string) => {
    const lower = meaning.toLowerCase();
    if (['yes', 'no', 'maybe'].includes(lower)) {
      return t(`tarot.answers.${lower}`);
    }
    return meaning;
  };

  const getLocalizedYesNoDescription = () => {
    if (!yesNoResult) return '';

    const cardKey = normalizeTarotCardKey(yesNoResult.response.name);
    return t(`tarot.result.descriptions.${cardKey}`, {
      defaultValue: yesNoResult.response.description,
    });
  };

  const getLocalizedDailyBenefit = (benefitKey: keyof Pick<TarotDailyCardResponse['response'], 'health' | 'relationship' | 'career' | 'finance'>) => {
    if (!dailyResult) return '';

    const cardKey = normalizeTarotCardKey(dailyResult.response.name);
    return t(`tarot.result.benefitDescriptions.${cardKey}.${benefitKey}`, {
      defaultValue: dailyResult.response[benefitKey] as string,
    });
  };

  useEffect(() => {
    const spinTimer = setTimeout(() => setSpinning(true), SPIN_DELAY_MS);
    const nameTimer = setTimeout(() => setShowName(true), SPIN_DELAY_MS + SPIN_DURATION_MS);
    return () => {
      clearTimeout(spinTimer);
      clearTimeout(nameTimer);
    };
  }, []);


  const bfv: React.CSSProperties = {
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <AppBar
        title={t('tarot.header')}
        subtitle={t('tarot.subtitle')}
        image={WellbeingBg}
        onBack={() => navigate('/home/daily-tarot')}
        showBackButton
      />

      <main
        className="text-[#5A4B41] font-sans"
        style={{
          paddingTop: isNativeApp ? statusBarHeight + 55 : 60,
          paddingBottom: isNativeApp ? statusBarHeight + 20 : 20,
        }}
      >
        {/* Header - REMOVED and replaced by AppBar */}

        <div className="px-6 pt-10 pb-16">
          {/* Card */}
          <div style={{ perspective: '1200px' }} className="w-full h-full mx-auto">
            <div
              className="relative w-full h-full"
              style={{
                transformStyle: 'preserve-3d',
                WebkitTransformStyle: 'preserve-3d',
                transform: spinning ? `rotateY(${SPIN_DEG}deg)` : 'rotateY(0deg)',
                transition: spinning ? `transform ${SPIN_DURATION_MS}ms ease-out` : 'none',
              } as React.CSSProperties}
            >
              <img
                src={tarotCardImg}
                className="w-full h-full rounded-2xl block object-cover"
                alt="card back"
                style={bfv}
              />
              <img
                src={cardFrontImage}
                className="absolute inset-0 w-full h-full object-fit rounded-2xl"
                alt="tarot card"
                style={{ ...bfv, transform: 'rotateY(180deg)' }}
              />
            </div>
          </div>

          {showName && (
            <p className="text-center text-lg font-bold text-text-primary font-serif mt-2 mb-5 uppercase tracking-wide">
              {mode === 'card_of_day' ? dailyResult?.response.name : yesNoResult?.response.name}
            </p>
          )}

          {/* Benefits / Result — shown only after flip completes and card name appears */}
          {showName && <div className="mt-6">
            {mode === 'yes_or_no' && yesNoResult && (
              <>
                <p className="font-heading font-semibold text-[18px] leading-[28px] text-[#2C1911] mb-[12px]">{t('tarot.result.resultTitle')}</p>
                <div className="flex flex-col gap-[20px]">
                  <div className="flex gap-[10px] items-start">
                    <div className="pt-[4px]">
                      <div className="w-[20px] h-[20px] bg-[#4A7D5B]/15 rounded-full flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 3L4.5 8.5L2 6" stroke="#4A7D5B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-[13px] leading-[18px] text-[#2C1911] font-sans">
                      <Trans
                        i18nKey="tarot.result.meaningDescription"
                        values={{
                          meaning: getMeaningText(yesNoResult.response.meaning),
                          description: getLocalizedYesNoDescription(),
                        }}
                        components={[
                          <span key="meaning" className="font-bold" />,
                          <span key="description" className="font-medium text-[#2C1911]/90" />,
                        ]}
                      />
                    </p>
                  </div>
                </div>
              </>
            )}

            {mode === 'card_of_day' && dailyResult && (
              <>
                <p className="font-heading font-semibold text-[18px] leading-[28px] text-[#2C1911] mb-[12px]">{t('tarot.result.benefitsTitle')}</p>
                <div className="flex flex-col gap-[20px]">
                  {BENEFITS_KEYS.map(({ key, labelKey }) => (
                    <div key={key} className="flex gap-[10px] items-start">
                      <div className="pt-[4px]">
                        <div className="w-[20px] h-[20px] bg-[#4A7D5B]/15 rounded-full flex items-center justify-center">
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="20" height="20" rx="10" fill="#4A7D5B" fill-opacity="0.15" />
                            <g clip-path="url(#clip0_1_33814)">
                              <path d="M14.9003 9.00024C15.1287 10.1209 14.9659 11.286 14.4392 12.3011C13.9125 13.3163 13.0538 14.1203 12.0061 14.5789C10.9584 15.0375 9.78512 15.1231 8.68196 14.8214C7.57879 14.5197 6.6124 13.8489 5.94394 12.9209C5.27549 11.993 4.94537 10.8639 5.00864 9.72193C5.07191 8.58001 5.52475 7.49428 6.29163 6.64582C7.05852 5.79736 8.0931 5.23745 9.22284 5.05947C10.3526 4.88148 11.5092 5.09617 12.4998 5.66774" stroke="#4A7D5B" stroke-linecap="round" stroke-linejoin="round" />
                              <path d="M8.5 9.5L10 11L15 6" stroke="#4A7D5B" stroke-linecap="round" stroke-linejoin="round" />
                            </g>
                            <defs>
                              <clipPath id="clip0_1_33814">
                                <rect width="12" height="12" fill="white" transform="translate(4 4)" />
                              </clipPath>
                            </defs>
                          </svg>

                        </div>
                      </div>
                      <p className="text-[13px] leading-[18px] text-[#2C1911] font-sans">
                        <span className="font-bold">{t(labelKey)}: </span>
                        <span className="font-[400]">{getLocalizedDailyBenefit(key)}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>}
        </div>
      </main>
    </div>
  );
}
