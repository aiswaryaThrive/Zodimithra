import { useTranslation } from 'react-i18next';

interface HinduCalendarData {
    vikram: string | number | undefined;
    shaka: string | number | undefined;
    month: string;
    paksha: string;
}

interface HinduCalendarCardProps {
    data: HinduCalendarData;
}

export default function HinduCalendarCard({ data }: HinduCalendarCardProps) {
    const { t } = useTranslation();
    return (
        <div className="bg-[#fdfdfd] mt-4 rounded-[20px] p-5 shadow-[0_6px_10px_rgba(187,138,105,0.04)] mb-4">
            <h2 className="text-[20px]  text-text-primary mb-5">{t('tools.panchang.hinduCalendar.title')}</h2>

            <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center bg-[#ececec] bg-opacity-60 rounded-xl py-4">
                    <span className="text-[13px] text-[#20100d] font-normal mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.vikramSamvat')}</span>
                    <span className="text-[18px] text-[#321c1c]  font-medium">{data.vikram || '--'}</span>
                </div>

                <div className="flex flex-col items-center justify-center bg-[#ececec] bg-opacity-60 rounded-xl py-4">
                    <span className="text-[13px] text-[#20100d] font-normal mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.shakaSamvat')}</span>
                    <span className="text-[18px] text-[#321c1c] font-medium">{data.shaka || '--'}</span>
                </div>

                <div className="flex flex-col items-center justify-center bg-[#ececec] bg-opacity-60 rounded-xl py-4">
                    <span className="text-[13px] text-[#20100d] font-normal mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.month')}</span>
                    <span className="text-[18px] text-[#321c1c]  font-medium">{data.month || '--'}</span>
                </div>

                <div className="flex flex-col items-center justify-center bg-[#ececec] bg-opacity-60 rounded-xl py-4">
                    <span className="text-[13px] text-[#20100d] font-normal mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.paksha')}</span>
                    <span className="text-[18px] text-[#321c1c]  font-medium">{data.paksha || '--'}</span>
                </div>
            </div>
        </div>
    );
}
