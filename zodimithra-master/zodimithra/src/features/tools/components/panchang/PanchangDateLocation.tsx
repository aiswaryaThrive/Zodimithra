interface DateLocationProps {
    dateLabel: string;
    dateMeta: string;
    location: string;
}

export default function PanchangDateLocation({ dateLabel, dateMeta, location }: DateLocationProps) {
    return (
        <div
            className="rounded-[20px] px-5 py-4 flex items-center justify-between mb-4 shadow-[0_6px_12px_rgba(187,138,105,0.16)]"
            style={{
                background:
                    'linear-gradient(91.85deg, #AE8213 0.45%, #DDAB2C 40.09%, #E0C685 69.82%, #DDAB2C 99.55%)',
            }}
        >
            <div className="flex flex-col gap-0.5">
                <p className="text-[18px] leading-tight font-[500]  text-white">
                    {dateLabel}
                </p>
                <p className="text-[12px] text-white/85 tracking-wide font-normal">{dateMeta}</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-full flex items-center justify-center cursor-pointer">
                <span className="text-[12px] font-[400] text-[#2A1C13]">{location}</span>
            </div>
        </div>
    );
}
