import type { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  badge: string;
  fullWidth?: boolean;
}

export default function FeatureCard({ icon, title, description, badge, fullWidth }: FeatureCardProps) {
  return (
    <div
      className={`bg-[#faf8f5] rounded-2xl overflow-hidden p-[16.8px] flex flex-col gap-3 ${fullWidth ? 'w-full flex-row items-start' : 'min-h-[151px]'}`}
      style={{ border: '1px solid #e0d4c2' }}
    >
      {/* Icon circle */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: '#e0d4c2' }}
      >
        {icon}
      </div>

      <div className="flex flex-col gap-1 flex-1">
        <p className="font-serif text-[16px] leading-6 text-[#1a1714]">{title}</p>
        <p className="font-sans font-normal text-[11px] leading-[17.88px] text-[#6b6157]">{description}</p>
        <span
          className="self-start font-sans font-medium text-[10px] leading-[15px] text-[#6b6157] px-2 py-0.5 rounded-[14px]"
          style={{ background: '#e0d4c2' }}
        >
          {badge}
        </span>
      </div>
    </div>
  );
}
