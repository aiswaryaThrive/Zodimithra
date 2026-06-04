import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetPoojaDetailsQuery } from '@/store/epooja/api/epooja-api';
import { GlobalLoader } from '@/components/common/GlobalLoader';

import EPoojaDetailBanner from '../components/epooja/EPoojaDetailBanner';
import EPoojaInfoBar from '../components/epooja/EPoojaInfoBar';
import EPoojaAbout from '../components/epooja/EPoojaAbout';
import EPoojaPanditCard from '../components/epooja/EPoojaPanditCard';
import EPoojaBenefits from '../components/epooja/EPoojaBenefits';
import EPoojaIncluded from '../components/epooja/EPoojaIncluded';
import EPoojaBookingBar from '../components/epooja/EPoojaBookingBar';
import { useNativeApp } from '@/context/NativeAppContext';

export default function EPoojaDetailPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { isNativeApp, statusBarHeight } = useNativeApp()

    const { data: pooja, isLoading } = useGetPoojaDetailsQuery(Number(id), { skip: !id });

    if (isLoading) {
        return <GlobalLoader />;
    }

    if (!pooja) {
        return <div className="p-8 text-center bg-bg-primary">Pooja not found.</div>;
    }

    const pandit = pooja.pandits?.[0];

    return (
        <div className="min-h-screen bg-bg-primary pb-10 relative" style={{ paddingTop: isNativeApp ? statusBarHeight + 320 : 320 }}>
            <div className='fixed top-0 w-full z-50' style={{ paddingTop: isNativeApp ? statusBarHeight : 0 }}>
                <EPoojaDetailBanner
                    image={pooja.image}
                    name={pooja.name}
                    ratingAvg={pooja.rating_avg}
                    ratingCount={pooja.rating_count}
                    totalBookings={pooja.total_bookings}
                />

                <EPoojaInfoBar
                    duration={pooja.duration}
                    location={pooja.temple_location}
                    price={pooja.price}
                />
            </div>


            <div className="p-5">
                <EPoojaAbout description={pooja.description} />
                <EPoojaPanditCard pandit={pandit} />
                <EPoojaBenefits benefits={pooja.benefits} />
                <EPoojaIncluded includes={pooja.includes} />
            </div>

            <EPoojaBookingBar
                price={pooja.price}
                onBook={() => navigate(`/well-being/book/pooja/${pooja.id}`)}
                isBooking={false}
                hasBooked={pooja.has_booked}
            />
        </div>
    );
}
