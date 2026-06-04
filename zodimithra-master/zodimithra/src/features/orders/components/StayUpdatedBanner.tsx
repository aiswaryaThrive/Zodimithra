import Star from '@/assets/orders/start.png';
import { useTranslation } from 'react-i18next';

export default function StayUpdatedBanner() {
  const { t } = useTranslation();

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(167deg, #fef4dc 0%, #fce8c5 100%)',
        border: '0.8px solid rgba(205,139,24,0.2)',
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <img src={Star} alt="Stay Updated" className="w-5 h-5 object-contain" />
            <span className="font-sans font-bold text-[12px] text-[#cd8b18]">{t('orders.details.stayUpdated')}</span>
          </div>
          <p className="font-sans font-normal text-[11px] text-[#3e3832] leading-[17px]">
            {t('orders.details.turnOnAlerts')}
          </p>
        </div>

        <button
          className="flex items-center gap-1.5 text-white text-[10.5px] font-sans font-bold px-4 py-2.5 rounded-xl flex-shrink-0 active:scale-95 transition-all"
          style={{ background: 'linear-gradient(90deg, #cd8b18 0%, #c99326 100%)' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1.5C5 1.5 3.5 3 3.5 5v3.5l-1 1.5h9l-1-1.5V5C10.5 3 9 1.5 7 1.5z" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M5.5 10.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
          {t('orders.details.enableAlerts')}
        </button>
      </div>
    </div>
  );
}
