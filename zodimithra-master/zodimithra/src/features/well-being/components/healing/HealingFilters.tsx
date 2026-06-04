import React from 'react';
import { useTranslation } from 'react-i18next';

interface HealingFiltersProps {
    services: { id: number; name: string }[];
    activeId: number | null;
    onFilterChange: (id: number | null) => void;
}

export default function HealingFilters({ services, activeId, onFilterChange }: HealingFiltersProps) {
    const { t } = useTranslation();
    return (
        <div className='pr-5'>
            <div className="flex items-center gap-3 px-2.5 mt-4 overflow-x-auto no-scrollbar py-2">
                <button
                    onClick={() => onFilterChange(null)}
                    className={`flex-shrink-0 px-6 h-[38px] rounded-full text-[14px] font-medium transition-all flex items-center justify-center border border-solid ${activeId === null
                        ? 'bg-[#2D110D] border-[#2D110D] text-white'
                        : 'bg-white border-text-foreground text-[#2D110D]'
                        }`}
                >
                    {t('wellBeing.healingPage.filters.all')}
                </button>

                {services.map((service) => (
                    <button
                        key={service.id}
                        onClick={() => onFilterChange(service.id)}
                        className={`flex-shrink-0 px-6 h-[38px] rounded-full text-[14px] font-medium transition-all flex items-center justify-center border border-solid ${activeId === service.id
                            ? 'bg-[#2D110D] border-[#2D110D] text-white'
                            : 'bg-white border-text-foreground text-[#2D110D]'
                            }`}
                    >
                        {service.name}
                    </button>
                ))}
            </div>
        </div>

    );
}
