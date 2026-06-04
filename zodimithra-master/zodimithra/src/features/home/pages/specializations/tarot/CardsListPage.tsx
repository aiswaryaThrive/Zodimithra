import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import AppBar from '@/features/shared/components/AppBar';
import WellbeingBg from '@/assets/profile/vastu.png';
import tarotCardImg from '@/assets/tarrot/tarotcard.png';
import {
  getAllTarotCards,
  getTarotDailyCardData,
  getTarotYesNoData,
  type TarotCard,
} from '@/features/astrology/services/tarotService';
import type { TarotDailyCardResponse, TarotYesNoResponse } from '@/types/home/tarot-types';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { toast } from 'react-toastify';

type Mode = 'card_of_day' | 'yes_or_no';

interface ResultState {
  mode: Mode;
  cardFrontImage: string;
  dailyResult?: TarotDailyCardResponse;
  yesNoResult?: TarotYesNoResponse;
}

const MAJOR_ARCANA = [
  'The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor',
  'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit',
  'Wheel of Fortune', 'Justice', 'The Hanged Man', 'Death', 'Temperance',
  'The Devil', 'The Tower', 'The Star', 'The Moon', 'The Sun', 'Judgement', 'The World',
];

function randomMajorArcana(): string {
  return MAJOR_ARCANA[Math.floor(Math.random() * MAJOR_ARCANA.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function CardsListPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const state = location.state as { mode?: Mode; question?: string } | null;
  const mode: Mode = state?.mode ?? 'card_of_day';

  const [displayCards, setDisplayCards] = useState<TarotCard[]>([]);
  const [cardsLoading, setCardsLoading] = useState(true);
  const [shuffleDone, setShuffleDone] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [resultState, setResultState] = useState<ResultState | null>(null);

  useEffect(() => {
    getAllTarotCards()
      .then(data => setDisplayCards(shuffle(data)))
      .finally(() => setCardsLoading(false));
  }, []);

  // Visual shuffle: re-shuffle the display order 4 times so cards physically
  // move to new grid positions, then mark done so taps are enabled
  useEffect(() => {
    if (!cardsLoading && displayCards.length > 0) {
      let pass = 0;
      const PASSES = 4;
      const INTERVAL = 600;

      const run = () => {
        if (pass >= PASSES) {
          setShuffleDone(true);
          return;
        }
        setDisplayCards(prev => shuffle([...prev]));
        pass++;
        setTimeout(run, INTERVAL);
      };

      const t = setTimeout(run, 150);
      return () => clearTimeout(t);
    }
  }, [cardsLoading]);

  const handleCardSelect = async (card: TarotCard) => {
    if (apiLoading) return;
    setApiLoading(true);
    try {
      if (mode === 'yes_or_no') {
        const data: TarotYesNoResponse = await getTarotYesNoData(card.name, undefined, (i18n.language || 'en').split('-')[0]);
        if (!data?.response?.card_image?.classic) throw new Error('bad_response');
        setResultState({
          mode,
          cardFrontImage: data.response.card_image.classic,
          yesNoResult: data,
        });
      } else {
        const data: TarotDailyCardResponse = await getTarotDailyCardData(randomMajorArcana(), (i18n.language || 'en').split('-')[0]);
        if (!data?.response?.card_image?.classic) throw new Error('bad_response');

        const newResultState = {
          mode,
          cardFrontImage: data.response.card_image.classic,
          dailyResult: data,
        };

        const today = new Date().toDateString();
        localStorage.setItem('tarot_daily_card', JSON.stringify({ date: today, result: newResultState }));

        setResultState(newResultState);
      }
    } catch (err) {
      console.error('Tarot API error:', err);
      setApiLoading(false);
      toast.error('Could not read this card. Please tap another card to try again.');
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
        className="text-[#5A4B41] font-sans overflow-x-hidden"
        style={{
          paddingTop: isNativeApp ? statusBarHeight + 55 : 60,
          paddingBottom: isNativeApp ? statusBarHeight + 20 : 20,
        }}
      >
        {apiLoading && <GlobalLoader fullScreen />}

        {resultState && (
          <Navigate to="/home/daily-tarot/result" state={resultState} />
        )}

        {/* Header - REMOVED and replaced by AppBar */}

        {/* Card grid */}
        <div className="px-4 pt-3 pb-10">
          {/* <p className="text-center text-sm text-text-primary/70 mb-4">
          Choose a card to Find-out what awaits you today
        </p> */}
          {cardsLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-8 h-8 border-2 border-[#7B4F3A] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-2">
              {displayCards.map(card => (
                <motion.div
                  key={card.id}
                  layout
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  onClick={() => shuffleDone && handleCardSelect(card)}
                  className="rounded-xl overflow-hidden cursor-pointer active:scale-95"
                >
                  <img
                    src={tarotCardImg}
                    alt={card.name}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
