import type { TempleDetails } from '../types/order-types';
import { useTranslation } from 'react-i18next';

const iconBg = {
  background: 'linear-gradient(135deg, rgba(138,99,21,0.15) 0%, rgba(239,206,128,0.25) 100%)',
  border: '0.8px solid rgba(138,99,21,0.1)',
};

interface TempleDetailsCardProps {
  details: TempleDetails;
}

export default function TempleDetailsCard({ details }: TempleDetailsCardProps) {
  const { t } = useTranslation();

  return (
    <div className="bg-[#faf8f5] rounded-2xl p-4" style={{ border: '0.8px solid #d2c9bc' }}>
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-1 h-4 rounded-full bg-[#8a6315]" />
        <span className="font-sans font-bold text-[12px] text-[#1a1714]">{t('orders.details.templeDetails')}</span>
      </div>

      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg" style={iconBg}>
          🛕
        </div>
        <div>
          <p className="font-sans font-medium text-[10px] text-[#6b6157] tracking-[0.5px] uppercase mb-1">{t('orders.details.temple')}</p>
          <p className="font-sans font-medium text-[13px] text-[#1a1714] leading-5">{details.name}</p>
          <p className="font-sans font-normal text-[11px] text-[#6b6157]">{details.location}</p>
        </div>
      </div>

      <div
        className="mb-3 h-px"
        style={{ background: 'linear-gradient(90deg, #d2c9bc 0%, #d2c9bc 50%, rgba(210,201,188,0) 100%)' }}
      />

      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={iconBg}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="7.5" stroke="#8a6315" strokeWidth="1.2" />
            <path d="M9 5v4l2.5 2.5" stroke="#8a6315" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="font-sans font-medium text-[10px] text-[#6b6157] tracking-[0.5px] uppercase mb-1">{t('orders.details.poojaDateLabel')}</p>
          <p className="font-sans font-medium text-[13px] text-[#1a1714] leading-5">{details.pooja_date}</p>
          {details.pandit_name && (
            <p className="font-sans font-normal text-[11px] text-[#6b6157]">{t('orders.details.byPandit', { pandit: details.pandit_name })}</p>
          )}
        </div>
      </div>
    </div>
  );
}
