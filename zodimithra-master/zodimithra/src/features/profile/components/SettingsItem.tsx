// No specific icon imports needed for these props; handled through ReactNode

interface SettingsItemProps {
    icon: string | React.ReactNode;
    label: string;
    value?: string;
    isToggle?: boolean;
    isDestructive?: boolean;
    hasChevron?: boolean;
    onClick?: () => void;
}

export default function SettingsItem({ 
    icon, 
    label, 
    value, 
    isToggle, 
    isDestructive,
    onClick 
}: SettingsItemProps) {
    return (
        <div 
            className="flex items-center justify-between py-[14px] cursor-pointer"
            onClick={onClick}
        >
            <div className="flex items-center gap-4">
                <div className="w-[24px] h-[24px] flex items-center justify-center">
                    {typeof icon === 'string' ? (
                        <img src={icon} alt={label} className="w-[22px] object-contain" />
                    ) : (
                        icon
                    )}
                </div>
                <span className={`text-[15px] font-[500] ${isDestructive ? 'text-[#FF4A4A]' : 'text-[#4A3E38]'}`}>
                    {label}
                </span>
            </div>
            
            <div className="flex items-center">
                {value && (
                    <div className="bg-[#BCAAA0]/60 px-3 py-[3px] rounded-full">
                        <span className="text-[11px] text-[#FCFAF8] font-[500]">{value}</span>
                    </div>
                )}
                {isToggle && (
                    <div className="w-[44px] h-[24px] bg-[#E1D1C4] rounded-full p-[2px] flex items-center transition-colors">
                        <div className="w-[20px] h-[20px] bg-white rounded-full shadow-sm transition-transform translate-x-[20px]" />
                    </div>
                )}
            </div>
        </div>
    );
}
