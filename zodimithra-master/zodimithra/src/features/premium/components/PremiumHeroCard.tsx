interface PremiumHeroCardProps {
  onUpgrade: () => void;
  badge: string;
  titleFirstLine: string;
  titleSecondLine: string;
  description: string;
  pricePeriod: string;
  upgradeLabel: string;
}

export default function PremiumHeroCard({
  onUpgrade,
  badge,
  titleFirstLine,
  titleSecondLine,
  description,
  pricePeriod,
  upgradeLabel,
}: PremiumHeroCardProps) {
  return (
    <div
      className="rounded-[20px] overflow-hidden relative h-[353px] w-full"
      style={{
        background: 'linear-gradient(144.6deg, #2A2318 0%, #1A1510 60%, #251E12 100%)',
      }}
    >
      {/* Radial glow top-right */}
      <div
        className="absolute w-[200px] h-[200px] rounded-full pointer-events-none"
        style={{
          top: -60,
          right: -60.4,
          background: 'radial-gradient(70.71% 70.71% at 50% 50%, rgba(196, 154, 42, 0.18) 0%, rgba(196, 154, 42, 0) 70%)',
        }}
      />

      {/* Background subtle star pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          {[...Array(12)].map((_, i) => (
            <circle
              key={i}
              cx={(i * 37 + 20) % 400}
              cy={(i * 29 + 15) % 300}
              r={i % 3 === 0 ? 1.5 : 1}
              fill="#f0d080"
            />
          ))}
        </svg>
      </div>

      <div className="relative h-full w-full">
        {/* Pill badge */}
        <div
          className="absolute flex items-center gap-[6px] px-[11.8px] py-[3.8px] rounded-full"
          style={{
            left: '28px',
            top: '30px',
            background: 'rgba(196, 154, 42, 0.2)',
            border: '1px solid rgba(196, 154, 42, 0.5)',
          }}
        >
          <span
            className="w-[5px] h-[5px] rounded-full flex-shrink-0"
            style={{ background: '#C49A2A' }}
          />
          <span
            className="font-poppins font-medium text-[10px] tracking-[1.2px] uppercase"
            style={{ color: '#F0D080' }}
          >
            {badge}
          </span>
        </div>
        {/* Heading */}
        <h1
          className="absolute flex flex-col items-start"
          style={{
            left: '28px',
            right: '27.6px',
            top: '69.9px',
            height: '70.7px',
            paddingBottom: '0.7px',
          }}
        >
          <div
            className="font-sofia font-light text-[28px] leading-[35px] flex items-center"
            style={{
              width: '251px',
              height: '70px',
              color: '#F5EDDA',
            }}
          >
            <div className="flex flex-col">
              <span className="truncate">{titleFirstLine}</span>
              <span className="truncate">{titleSecondLine}</span>
            </div>
          </div>
        </h1>
        <div
          className="absolute flex flex-col items-start"
          style={{
            left: '28px',
            top: '146.6px',
            height: '39px',
            maxWidth: '260px',
          }}
        >
          <p
            className="font-sofia font-medium text-[12px] leading-[20px] tracking-[0.3px] flex items-center"
            style={{ 
              color: 'rgba(245, 237, 218, 0.55)',
              width: '240px',
              height: '39px',
            }}
          >
            {description}
          </p>
        </div>

        {/* Price Section */}
        <div
          className="absolute"
          style={{
            left: '28px',
            right: '27.6px',
            top: '205.6px',
            height: '52px',
          }}
        >
          <span
            className="font-poppins font-normal text-[20px] leading-[28px] absolute flex items-center"
            style={{ color: '#F0D080', left: 0, top: '22.4px', width: '8.88px', height: '28px' }}
          >
            ₹
          </span>
          <span
            className="font-sofia font-light text-[52px] leading-[52px] tracking-[-1.3px] absolute flex items-center gap-[6px]"
            style={{ color: '#F5EDDA', left: '10.49px', top: 0, height: '52px' }}
          >
            249
            <span
              className="font-poppins font-medium text-[11px] leading-[16px] tracking-[0.88px] flex items-center whitespace-nowrap"
              style={{ color: 'rgba(245, 237, 218, 0.45)', height: '17px' }}
            >
              {pricePeriod}
            </span>
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={onUpgrade}
          className="absolute rounded-[12px] font-sofia font-medium text-[13px] tracking-[1.04px] uppercase text-[#1A1510] active:scale-[0.98] transition-transform flex items-center justify-center"
          style={{
            left: '28px',
            right: '27.6px',
            top: '277.6px',
            height: '48px',
            background: 'linear-gradient(98.93deg, #C49A2A 0%, #F0D080 50%, #C49A2A 100%)',
          }}
        >
          {upgradeLabel}
        </button>
      </div>
    </div>
  );
}
