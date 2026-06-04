import React from 'react';
import { motion } from 'framer-motion';
import type { SlotSpec } from './TarotSlots';

interface TarotReadingResultsProps {
  slots: SlotSpec[];
  readingData: any;
}

export function TarotReadingResults({ slots, readingData }: TarotReadingResultsProps) {
  if (!readingData) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 gap-4 flex flex-col w-full"
    >
      {slots.map(slot => {
        const data = readingData[slot.id];
        const text = data ? data[`meaning_${slot.id}`] : '';
        return (
          <div key={slot.id} className="bg-[#f8f4f1]  rounded-2xl p-3 border border-[#dcc6a0]">
            <h3 className="text-lg font-semibold font-serif mb-2 text-text-primary">{slot.label}</h3>
            <p className="text-text-primary text-sm leading-relaxed">{text}</p>
          </div>
        );
      })}
    </motion.div>
  );
}
