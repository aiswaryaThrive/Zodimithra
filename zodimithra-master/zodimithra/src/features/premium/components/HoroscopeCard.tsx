function SparkleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2v3M10 15v3M2 10h3M15 10h3" stroke="#c49a2a" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" stroke="#c49a2a" strokeWidth="1.2" />
      <path d="M4.22 4.22l2.12 2.12M13.66 13.66l2.12 2.12M4.22 15.78l2.12-2.12M13.66 6.34l2.12-2.12" stroke="#c49a2a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function CheckDot() {
  return (
    <div
      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: 'rgba(196,154,42,0.15)' }}
    >
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
        <path d="M1.5 4.5l2 2 4-4" stroke="#c49a2a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

interface HoroscopeCardProps {
  title: string;
  description: string;
  checkItems: string[];
}

export default function HoroscopeCard({ title, description, checkItems }: HoroscopeCardProps) {
  return (
    <div
      className="rounded-2xl overflow-hidden relative p-4"
      style={{
        background: 'linear-gradient(148deg, #2a2318 0%, #1a1510 100%)',
      }}
    >
      {/* Radial glow bottom-right */}
      <div
        className="absolute w-[80px] h-[80px] rounded-full pointer-events-none"
        style={{
          bottom: -20,
          right: -20,
          background: 'radial-gradient(circle, rgba(196,154,42,0.12) 0%, rgba(196,154,42,0) 70%)',
        }}
      />

      {/* Icon */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
        style={{ background: 'rgba(196,154,42,0.15)' }}
      >
        <SparkleIcon />
      </div>

      {/* Title */}
      <p className="font-serif text-[16px] leading-6 mb-1" style={{ color: '#f5edda' }}>
        {title}
      </p>
      <p className="font-sans font-normal text-[11px] leading-[17.88px] mb-3" style={{ color: 'rgba(245,237,218,0.5)' }}>
        {description}
      </p>

      {/* Check items */}
      <div className="flex flex-col">
        {checkItems.map((item, i) => (
          <div
            key={item}
            className="flex items-center gap-2 py-1.5"
            style={i < checkItems.length - 1 ? { borderBottom: '0.8px solid rgba(224,212,194,0.2)' } : {}}
          >
            <CheckDot />
            <span className="font-sans font-normal text-[12px]" style={{ color: 'rgba(245,237,218,0.7)' }}>
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
