import { ArrowRight, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { ApiOrder } from '../types/order-types';
import OrderStatusBadge from './OrderStatusBadge';
import OrderServiceTag from './OrderServiceTag';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';

interface OrderCardProps {
  order: ApiOrder;
}

export default function OrderCard({ order }: OrderCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { showPayments } = useNativeApp();
  const isInProgress = order.status === 'in_progress';
  const actionLabel = t('orders.actions.viewDetails', 'VIEW DETAILS');
  const isDownload = actionLabel.includes('DOWNLOAD');

  const cardStyle = isInProgress
    ? {
        background: 'linear-gradient(154deg, rgba(138,99,21,0.05) 0%, rgba(239,206,128,0.1) 100%)',
        border: '0.8px solid rgba(138,99,21,0.2)',
      }
    : { background: '#faf8f5', border: '0.8px solid #d2c9bc' };

  const dividerStyle = isInProgress
    ? { borderTop: '0.8px solid rgba(138,99,21,0.15)' }
    : { borderTop: '0.8px solid #d2c9bc' };

  return (
    <div className="rounded-2xl overflow-hidden" style={cardStyle}>
      {/* Top row: tag + status */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={isInProgress ? {} : { borderBottom: '0.8px solid #d2c9bc' }}
      >
        <OrderServiceTag type={order.type} />
        <OrderStatusBadge status={order.status} />
      </div>

      {/* Content */}
      <div className="px-4 pt-3 pb-3">
        <p className="font-sans font-medium text-[15px] leading-[22px] text-[#1a1714] mb-1">
          {order.title}
        </p>
        <p className="font-sans font-normal text-[12px] leading-4 text-[#6b6157] mb-3">
          {order.subtitle}
        </p>
        <div className="flex items-center justify-between">
          {showPayments ? (
            <span className="font-sans font-bold text-[13px] text-[#8a6315]">
              ₹{order.price}
            </span>
          ) : (
            <span />
          )}
          <span className="font-sans text-[11px] text-[#6b6157] bg-[rgba(234,227,215,0.6)] px-2 py-0.5 rounded-full">
            {order.date}
          </span>
        </div>
      </div>

      {/* Action row */}
      <div style={dividerStyle}>
        <button
          onClick={() => navigate(`/orders/${order.type}/${order.id}`)}
          className="w-full flex items-center justify-between px-4 py-3 active:bg-black/5 transition-colors"
        >
          <div className="flex items-center gap-2 font-sans font-bold text-[10.5px] text-[#8a6315] tracking-[0.44px] uppercase">
            {isDownload && <Download size={13} />}
            {actionLabel}
          </div>
          <ArrowRight size={14} className="text-[#8a6315]" />
        </button>
      </div>
    </div>
  );
}
