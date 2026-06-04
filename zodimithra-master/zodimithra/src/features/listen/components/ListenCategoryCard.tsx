import fallback from '@/assets/shared/fallback.png';

interface ListenCategoryCardProps {
    title: string;
    subtitle: string;
    image: string;
    onClick: () => void;
    item_count: number
}

export default function ListenCategoryCard({ title, subtitle, image, item_count, onClick }: ListenCategoryCardProps) {
    return (
        <div
            onClick={onClick}
            className="relative h-[110px] rounded-[12px] overflow-hidden cursor-pointer group  border border-[#BDB09F]"
        >
            {/* Background Image with Tint Overlay */}
            <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 z-0" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
            <div className="absolute inset-0 bg-[#C8BCAB]/75 z-10" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-3 z-30">
                <div className="w-[42px] h-[42px] rounded-full  mb-2 ">
                    <img src={image} className="w-[42px] h-[42px] rounded-full  object-cover" alt="" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                </div>
                <p className="text-[17px] font-bold text-accent-primary leading-tight">{title}</p>
                <p className="text-xs font-medium text-text-primary mt-0.5">{item_count}+ {subtitle}</p>
            </div>
        </div>
    );
}
