import { useTranslation } from 'react-i18next';

interface PanchangRecord {
    tithi: string;
    karan: string;
    nakshatra: string;
    yog: string;
    karanTime?: string;
}

interface PanchangTableProps {
    data: PanchangRecord;
}

export default function PanchangTable({ data }: PanchangTableProps) {
    const { t } = useTranslation();

    const rows: Array<{ label: string; value: string }> = [
        { label: t('tools.panchang.table.tithi'), value: data.tithi },
        { label: t('tools.panchang.table.karan'), value: data.karan },
        { label: t('tools.panchang.table.nakshatra'), value: data.nakshatra },
        { label: t('tools.panchang.table.yog'), value: data.yog },
    ];

    if (data.karanTime) {
        rows.push({ label: t('tools.panchang.table.karan'), value: data.karanTime });
    }

    return (
        <div className="bg-[#F9F4F0] rounded-[16px] px-5 pt-5 pb-5 shadow-[0_2px_10px_rgba(187,138,105,0.06)] flex flex-col">
            <p className="text-[20px] font-semibold font-sans text-[#2A0B07] mb-3">
                {t('tools.panchang.table.title')}
            </p>

            <div className="flex flex-col border border-[#EBB863] rounded-[12px] overflow-hidden">
                {rows.map((row, idx) => (
                    <div key={`${row.label}-${idx}`}>
                        <div className="flex items-center justify-between px-4 py-4">
                            <span className="text-[14px] text-[#2A0B07] font-normal">
                                {row.label}
                            </span>
                            <span className="text-[14px] text-[#2A0B07] font-normal">
                                {row.value}
                            </span>
                        </div>
                        {idx < rows.length - 1 && (
                            <div className="h-px bg-[#EBB863]/70 " />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
