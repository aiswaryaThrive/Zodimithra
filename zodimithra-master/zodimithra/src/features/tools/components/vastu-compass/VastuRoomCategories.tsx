import React from 'react';
import type { RoomConfig } from './VastuCompassConfig';
import { useTranslation } from 'react-i18next';

interface VastuRoomCategoriesProps {
    roomsConfig: Record<string, RoomConfig>;
    selectedRoomId: string;
    onSelectRoom: (id: string) => void;
}

export default function VastuRoomCategories({ roomsConfig, selectedRoomId, onSelectRoom }: VastuRoomCategoriesProps) {
    const { t } = useTranslation();

    return (
        <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8 pb-1" style={{ scrollbarWidth: "none" }}>
            {Object.values(roomsConfig).map((room) => {
                const isSelected = selectedRoomId === room.id;
                const label = t(`tools.vastuRooms.${room.id}`, { defaultValue: room.label });
                return (
                    <div
                        key={room.id}
                        onClick={() => onSelectRoom(room.id)}
                        className={`flex items-center gap-1.5 px-[14px] py-[7px] h-[30px] rounded-[20px] text-[12px] font-heading font-semibold transition-all whitespace-nowrap cursor-pointer ${isSelected
                            ? 'bg-[#3B1F0A] text-[#FAC775]'
                            : 'bg-white text-black'
                            }`}
                    >
                        <span className="text-sm">{room.icon}</span>
                        {label}
                    </div>
                );
            })}
        </div>
    );
}
