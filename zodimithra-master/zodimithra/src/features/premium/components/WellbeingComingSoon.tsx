import { Heart } from 'lucide-react';

interface WellbeingComingSoonProps {
  label: string;
  title: string;
  description: string;
}

export default function WellbeingComingSoon({ label, title, description }: WellbeingComingSoonProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans font-normal text-[10px] tracking-[1px] uppercase text-[#6b6157] px-1">
        {label}
      </p>
      <div
        className="bg-[#faf8f5] rounded-2xl p-[16.8px] opacity-40"
        style={{ border: '1px solid #e0d4c2' }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
          style={{ background: '#e0d4c2' }}
        >
          <Heart size={16} className="text-[#6b6157]" />
        </div>
        <p className="font-serif text-[16px] leading-6 text-[#1a1714] mb-1">{title}</p>
        <p className="font-sans font-normal text-[11px] leading-[17.88px] text-[#6b6157]">
          {description}
        </p>
      </div>
    </div>
  );
}
