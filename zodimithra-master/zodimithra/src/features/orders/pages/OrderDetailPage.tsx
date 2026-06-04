import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useNativeApp } from '@/context/NativeAppContext';
import OrderDetailServiceCard from '../components/OrderDetailServiceCard';
import OrderDetailBanner from '../components/OrderDetailBanner';
import TempleDetailsCard from '../components/TempleDetailsCard';
import StayUpdatedBanner from '../components/StayUpdatedBanner';
import BookingDetailsCard from '../components/BookingDetailsCard';
import { useGetOrderDetailQuery } from '@/store/orders/api/orders-api';
import type { BookingDetails, TempleDetails } from '../types/order-types';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/love-calculator/lovecalculatorback.png";
import { useTranslation } from 'react-i18next';

export default function OrderDetailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { type, id } = useParams<{ type: string; id: string }>();
  const { statusBarHeight, isNativeApp } = useNativeApp();

  const { data: order, isLoading, isError } = useGetOrderDetailQuery(
    { type: type!, id: id! },
    { skip: !type || !id }
  );

  if (isLoading) {
    return (
      <GlobalLoader fullScreen={true} />
    );
  }

  if (isError || !order) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <p className="font-sans text-[14px] text-[#6b6157]">{t('orders.details.notFound')}</p>
      </div>
    );
  }

  const templeDetails: TempleDetails | undefined = order.temple_details
    ? {
      name: order.temple_details.name,
      location: order.temple_details.location,
      pandit_name: order.temple_details.pandit_name,
      pooja_date: order.temple_details.pooja_date,
    }
    : undefined;

  const bookingDetails: BookingDetails | undefined = order.booking_details
    ? {
      devotee: order.booking_details.devotee,
      bookingDate: order.booking_details.booking_date,
      orderId: order.booking_details.order_id,
      amountPaid: order.booking_details.amount_paid,
      paymentMethod: order.booking_details.payment_method,
      paymentStatus: order.booking_details.payment_status,
    }
    : undefined;

  const scheduledDate = order.booking_date
    ? new Date(order.booking_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : undefined;

  const isToday = order.booking_date
    ? new Date(order.booking_date).toDateString() === new Date().toDateString()
    : false;

  return (
    <div className="min-h-screen bg-bg-primary pb-12" style={{ paddingTop: isNativeApp ? statusBarHeight + 65 : 80 }}>
      <AppBar
        title={t('orders.details.title')}
        subtitle={t('orders.details.subtitle')}
        showBackButton={true}
        image={CalendarBg}
        imageClassName="w-20 h-14 top-[15px] right-[5px] opacity-25"
      // rightChildren={
      //   <button
      //     onClick={() => setIsSearching(true)}
      //     className="p-2 rounded-full bg-white/10 text-[#EBB863] hover:bg-white/20 transition-all active:scale-95"
      //   >
      //     <Search size={22} />
      //   </button>
      // }
      />

      <div className="px-4 space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
        <OrderDetailServiceCard order={order} />

        {order.status === 'in_progress' && order.type === 'epooja' && scheduledDate && (
          <OrderDetailBanner
            date={scheduledDate}
            isToday={isToday}
            videoDelivery={t('orders.details.videoDelivery', { date: scheduledDate })}
          />
        )}

        {templeDetails && order.type === 'epooja' && (
          <TempleDetailsCard details={templeDetails} />
        )}

        {order.status === 'in_progress' && <StayUpdatedBanner />}

        {bookingDetails && (
          <BookingDetailsCard details={bookingDetails} />
        )}
      </div>
    </div>
  );
}
