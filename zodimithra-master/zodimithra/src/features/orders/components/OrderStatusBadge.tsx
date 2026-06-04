import type { OrderStatus } from '../types/order-types';
import { useTranslation } from 'react-i18next';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const { t } = useTranslation();

  if (status === 'in_progress') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold font-sans text-[#cd8b18] bg-[#fef4dc] border border-[rgba(205,139,24,0.3)] rounded-full px-2.5 py-1 tracking-[0.5px] uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cd8b18] opacity-80 animate-pulse" />
        {t('orders.status.in_progress', 'In Progress')}
      </span>
    );
  }

  if (status === 'completed') {
    return (
      <span className="inline-flex items-center text-[10px] font-semibold font-sans text-[#2d6c50] bg-[#e7f3ed] border border-[rgba(45,108,80,0.3)] rounded-full px-2.5 py-1 tracking-[0.5px] uppercase">
        {t('orders.status.completed', 'Completed')}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center text-[10px] font-semibold font-sans text-[#a63830] bg-[#fdeeed] border border-[rgba(166,56,48,0.3)] rounded-full px-2.5 py-1 tracking-[0.5px] uppercase">
      {t('orders.status.cancelled', 'Cancelled')}
    </span>
  );
}
