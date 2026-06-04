import { zodiacData } from './chineseHoroscopeData';

interface ZodiacCircleProps {
    selectedId: number | null;
}

export default function ZodiacCircle({ selectedId }: ZodiacCircleProps) {
    // We want the selected zodiac to be at the top (0 degrees).
    // Each zodiac occupies 360 / 12 = 30 degrees.
    // Rat (id=4) is naturally at index 0 if we order by ID.
    // Let's rely on the natural order in zodiacData (which is Monkey=0, Rooster=1... Wait).
    // Rat is ID 4 in our array, Ox is 5, Tiger 6...
    // Let's sort them in chronological order for the wheel:
    // Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, Pig.

    const chronoOrder = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];

    // Sort items so they appear in a proper circle
    const arrangedZodiacs = chronoOrder.map(signName =>
        zodiacData.find(z => z.sign === signName)!
    );

    // Calculate rotation. 
    // If selected sign is Ox (index 1), we want index 1 to be at the top. 
    // So we rotate the wheel by -30 degrees.
    let wheelRotation = 0;
    const selectedZodiac = selectedId !== null ? arrangedZodiacs.find(z => z.id === selectedId) : null;

    if (selectedId !== null) {
        const selectedIndex = arrangedZodiacs.findIndex(z => z.id === selectedId);
        if (selectedIndex !== -1) {
            wheelRotation = -(selectedIndex * 30);
        }
    }

    return (
        <div className="bg-[#f9f5f0] rounded-[24px] p-2 py-8 mb-4 flex justify-center items-center shadow-[0_2px_10px_rgba(187,138,105,0.10)] overflow-hidden">
            <div className="relative w-[340px] h-[340px] flex justify-center items-center">

                {/* Center Badge */}
                <div className="absolute z-10 w-[80px] h-[80px] border-[2.5px] border-[#3D2F26] rounded-full flex flex-col items-center justify-center  shadow-sm transition-all duration-500">
                    {selectedZodiac ? (
                        <div className="flex flex-col items-center justify-center animate-in zoom-in fade-in duration-700">
                            <img src={selectedZodiac.image} alt={selectedZodiac.sign} className="w-8 h-8 object-contain drop-shadow-sm mb-0.5" />
                            <span className="text-text-primary text-[13px] font-medium leading-tight">{selectedZodiac.sign}</span>
                        </div>
                    ) : (
                        <span className="text-[#3D2F26] text-[28px] font-bold tracking-widest leading-none  transition-opacity duration-300">生肖</span>
                    )}
                </div>

                {/* Rotating Wheel Container */}
                <div
                    className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-out"
                    style={{ transform: `rotate(${wheelRotation}deg)` }}
                >
                    {arrangedZodiacs.map((zodiac, i) => {
                        const angle = i * 30; // 0, 30, 60...
                        // Position using trigonometry. 0 degree = Top (which is -90 in standard math).
                        // x = r * sin(angle), y = -r * cos(angle)
                        const radius = 135; // Increased distance from center for a larger wheel scale
                        const rad = (angle * Math.PI) / 180;
                        const x = Math.sin(rad) * radius;
                        const y = -Math.cos(rad) * radius;

                        // Counter-rotate the inner elements so they remain upright
                        const itemCounterRotation = -wheelRotation;

                        const isSelected = selectedId === zodiac.id;

                        return (
                            <div
                                key={zodiac.id}
                                className="absolute w-[60px] h-[60px] flex flex-col items-center justify-center -ml-[30px] -mt-[30px]"
                                style={{
                                    left: '50%',
                                    top: '50%',
                                    transform: `translate(${x}px, ${y}px)`
                                }}
                            >
                                <div
                                    className={`flex flex-col items-center justify-center transition-all duration-1000 ease-out ${isSelected ? 'opacity-0 scale-50' : 'scale-100 opacity-90'}`}
                                    style={{ transform: `rotate(${itemCounterRotation}deg)` }}
                                >
                                    <img src={zodiac.image} alt={zodiac.sign} className="w-10 h-10 object-contain mb-1 drop-shadow-sm" />
                                    <span className={`text-[11px] font-medium text-text-primary`}>
                                        {zodiac.sign}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
