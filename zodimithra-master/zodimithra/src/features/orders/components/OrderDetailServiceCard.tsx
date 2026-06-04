import type { ApiOrderDetail } from '../types/order-types';
import OrderStatusBadge from './OrderStatusBadge';
import epoojaImg from '@/assets/orders/e-pooja.png';
import vastuImg from '@/assets/orders/vastu.png';
import healingImg from '@/assets/orders/session.png';
import numerologyImg from '@/assets/orders/numerology.png';

const TYPE_IMAGES: Record<string, string> = {
  epooja: epoojaImg,
  vastu: vastuImg,
  healing: healingImg,
  numerology: numerologyImg,
};

interface OrderDetailServiceCardProps {
  order: ApiOrderDetail;
}

export default function OrderDetailServiceCard({ order }: OrderDetailServiceCardProps) {
  const img = TYPE_IMAGES[order.type] ?? epoojaImg;

  return (
    <div
      className="rounded-2xl px-4 py-4 flex items-center gap-4 bg-linear-to-br from-[#f5f1eb] via-[#d9c4ac] to-[#e7d6c8]"
      style={{
        border: '0.8px solid rgba(138,99,21,0.15)',
      }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(138,99,21,0.2) 0%, rgba(239,206,128,0.3) 100%)',
        }}
      >
        <img src={img} alt={order.title} className="w-5 h-5 object-contain" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-serif text-[20px] leading-7 text-[#1a1714] mb-0.5">{order.title}</p>
        <p className="font-sans font-normal text-[11px] text-[#6b6157] mb-2">
          {order.subtitle}
        </p>
        <OrderStatusBadge status={order.status} />
      </div>
    </div>
  );
}
