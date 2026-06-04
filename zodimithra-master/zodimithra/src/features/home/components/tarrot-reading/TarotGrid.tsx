import React from 'react';
import { motion } from 'framer-motion';
import plainCardImg from '@/assets/tarrot/plaincard.png';

interface TarotGridProps {
  deck: number[];
  selectedCards: (number | null)[];
  handleSelectCard: (index: number, slotIndex?: number) => void;
}

export function TarotGrid({ deck, selectedCards, handleSelectCard }: TarotGridProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {deck.map((cardIndex) => {
        const isSelected = selectedCards.includes(cardIndex);
        if (isSelected) {
          return <div key={cardIndex} className="w-[14%] aspect-[2/3] rounded-md bg-[#ddc6a1]" />; // Solid placeholder
        }

        return (
          <motion.div
            key={cardIndex}
            layoutId={`card-${cardIndex}`}
            drag
            dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
            dragElastic={0.6}
            whileDrag={{ zIndex: 50, scale: 1.1 }}
            onDragEnd={(e: any, info) => {
              if (info.offset.y < -40) {
                const dropX = info.point.x;
                const screenWidth = window.innerWidth;
                let targetSlot = 0;
                
                if (dropX > screenWidth * 0.33 && dropX < screenWidth * 0.66) {
                  targetSlot = 1;
                } else if (dropX >= screenWidth * 0.66) {
                  targetSlot = 2;
                }
                
                handleSelectCard(cardIndex, targetSlot);
              }
            }}
            onClick={() => handleSelectCard(cardIndex)}
            className="w-[14%] aspect-[2/3] rounded-md bg-[#ddc6a1] p-[2px] shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow flex items-center justify-center relative"
          >
            <img src={plainCardImg} alt="card" className="w-full h-full object-contain pointer-events-none" />
          </motion.div>
        );
      })}
    </div>
  );
}
