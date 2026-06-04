import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import ToolCard from './ToolCard';
import { useState } from 'react';
import kundliImg from '@/assets/tools/kundli.png';
import loveImg from '@/assets/tools/love.png';
import moonSignImg from '@/assets/tools/moonsign.png';
import sunSignImg from '@/assets/tools/sunsign.png';
import nakshathraImg from '@/assets/tools/naskshatra.png';
import muhurthImg from '@/assets/tools/muhurth.png';
import birthTimeImg from '@/assets/tools/birthtime.png';

const calculatorsList = [
    { label: 'Kundli Match', icon: kundliImg, path: '/tools/kundli-match' },
    { label: 'Love Calculator', icon: loveImg, path: '/tools/love-calculator' },
    // { label: 'Moon Sign', icon: moonSignImg },
    // { label: 'Sun Sign', icon: sunSignImg },
    // { label: 'Nakshathra', icon: nakshathraImg },
    { label: 'Mangal Dosh', icon: <Star size={26} strokeWidth={1} />, path: "/tools/mangal-dosha" },
    // { label: 'Muhurth Finder', icon: muhurthImg, isPremium: true },
    // { label: 'Birth-time Rectification', icon: birthTimeImg, isPremium: true },
];

export default function CalculatorsSection() {
    // Show 8 initially according to screenshot design (Show Less initially active, showing all rows)
    const [showAll, setShowAll] = useState(true);

    const displayedItems = showAll ? calculatorsList : calculatorsList.slice(0, 6);

    return (
        <div className="px-5 mb-8">
            <div className="flex justify-between items-center mb-4">
                <p className="text-md font-bold text-text-primary">Calculators</p>
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="text-xs text-text-secondary flex items-center hover:text-text-primary transition-colors"
                >
                    {showAll ? 'Show Less' : 'Show All'}
                    {showAll ? <ChevronUp size={16} className="ml-1" /> : <ChevronDown size={16} className="ml-1" />}
                </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {displayedItems.map((item, index) => (
                    <ToolCard
                        key={index}
                        icon={item.icon}
                        label={item.label}
                        isPremium={item.isPremium}
                        path={item.path}
                    />
                ))}
            </div>
        </div>
    );
}
