import type { OrderType } from '../types/order-types';
import epoojaImg from '@/assets/orders/e-pooja.png';
import vastuImg from '@/assets/orders/vastu.png';
import healingImg from '@/assets/orders/session.png';
import numerologyImg from '@/assets/orders/numerology.png';
import { useTranslation } from 'react-i18next';

interface OrderServiceTagProps {
  type: OrderType;
}

const TAG_CONFIG: Record<OrderType, { defaultLabel: string; img: string }> = {
  epooja: { defaultLabel: 'E-Pooja Booking', img: epoojaImg },
  vastu: { defaultLabel: 'Vastu Consultation', img: vastuImg },
  healing: { defaultLabel: 'Healing Session', img: healingImg },
  numerology: { defaultLabel: 'Numerology Reading', img: numerologyImg },
};

export default function OrderServiceTag({ type }: OrderServiceTagProps) {
  const { t } = useTranslation();
  const config = TAG_CONFIG[type] ?? { defaultLabel: type, img: epoojaImg };
  const label = t(`orders.types.${type}`, config.defaultLabel);

  return (
    <div className="flex items-center gap-2 font-sans font-medium text-[12px] text-[#3e3832]">
      <img src={config.img} alt={label} className="w-3.5 h-w-3.5 object-contain" />
      <span>{label}</span>
    </div>
  );
}
