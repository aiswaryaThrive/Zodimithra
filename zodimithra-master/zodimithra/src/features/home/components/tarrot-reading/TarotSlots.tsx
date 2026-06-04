import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import plainCardImg from '@/assets/tarrot/plaincard.png';

export interface SlotSpec {
  id: string;
  label: string;
}

interface TarotSlotsProps {
  slots: SlotSpec[];
  selectedCards: (number | null)[];
  readingData: any;
  isFlipped: boolean;
  slotImages: Record<string, string>;
}

export function TarotSlots({ slots, selectedCards, readingData, isFlipped, slotImages }: TarotSlotsProps) {
  return (
    <div className="flex justify-between gap-3 mb-8 max-w-md mx-auto">
      {slots.map((slot, index) => {
        const cardIndex = selectedCards[index];
        const hasCard = cardIndex !== null;
        const slotData = readingData ? readingData[slot.id] : null;

        return (
          <div key={slot.id} className="flex flex-col items-center flex-1">
            <div className="w-full aspect-[2/3] rounded-xl relative perspective-1000">
              {/* Empty Slot Outline */}
              {!hasCard && (
                <div className="absolute inset-0 rounded-xl bg-text-tertiary"></div>
              )}

              {/* Filled Card Box (Face Down & Face Up states) */}
              <AnimatePresence>
                {hasCard && cardIndex !== null && (
                  <motion.div
                    layoutId={`card-${cardIndex}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full h-full preserve-3d absolute inset-0 rounded-xl shadow-md cursor-pointer"
                    style={{
                      transformStyle: 'preserve-3d',
                      rotateY: isFlipped ? 180 : 0,
                      transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  >
                    {/* Front (Face Down image) */}
                    <div
                      className="absolute inset-0 backface-hidden rounded-xl bg-[#ddc6a1] flex items-center justify-center p-1"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <img src={plainCardImg} alt="Tarot Back" className="w-full h-full object-contain" />
                    </div>

                    {/* Back (Revealed Card) */}
                    <div
                      className="absolute inset-0 backface-hidden rounded-xl overflow-hidden shadow-inner border-2 border-[#DBCBB8] bg-white"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      {slotData && (
                        <div className="relative w-full h-full flex flex-col justify-end">
                          <img src={slotImages[slot.id] || plainCardImg} alt={slotData.name} className="absolute inset-0 w-full h-full object-cover" />
                          <div className="relative z-10 w-full mb-3 flex justify-center">
                            <span className="bg-[#FAF5ED]/95 px-3 py-1 rounded-sm shadow-sm text-[9px] font-extrabold font-serif uppercase tracking-widest text-text-primary text-center max-w-[85%] leading-tight border border-[#DBCBB8]">
                              {slotData.name}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <span className="mt-3 text-sm font-semibold text-text-primary">{slot.label}</span>
          </div>
        );
      })}
    </div>
  );
}
