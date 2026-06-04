import { ChevronDown, ChevronUp } from 'lucide-react';
import ToolCard from './ToolCard';
import { useState } from 'react';
import kundliImg from '@/assets/tools/kundli.png';
import vastu from '@/assets/tools/vastu.png';
import starWalk from '@/assets/tools/starwalk.png';
import panchangImg from '@/assets/tools/panchang.png';
import fortuneImg from '@/assets/tools/fortune.png';
import gemstoneImg from '@/assets/tools/gemstone.png';
import numeReportImg from '@/assets/tools/numerologyreport.png';
import nameCorrectionImg from '@/assets/tools/namecorrection.png';

const readingsList = [
    { label: 'Free Kundli', icon: kundliImg, path: '/tools/free-kundli' },
    // { label: 'Kundli Match', icon: kundliImg, path: '/tools/kundli-match' },
    // { label: 'Horoscope', icon: vastu },
    { label: 'Panchang', icon: panchangImg, path: "/tools/panchang" },
    // { label: 'Chinese Horoscope', icon: starWalk, path: '/tools/chinese-horoscope' },
    //     { label: 'Premium Panchang', icon: panchangImg, isPremium: true },
    //     { label: 'Fortune Report', icon: fortuneImg, isPremium: true },
    //     { label: 'Gemstone Report', icon: gemstoneImg, isPremium: true },
    //     { label: 'Numerology Report', icon: numeReportImg, isPremium: true },
    //     { label: 'Name Correction', icon: nameCorrectionImg, isPremium: true },
];

export default function ReadingsSection() {
    const [showAll, setShowAll] = useState(true);

    const displayedItems = showAll ? readingsList : readingsList.slice(0, 6);

    return (
        <div className="px-5 mb-8">
            <div className="flex justify-between items-center mb-4">
                <p className="text-md font-bold text-text-primary">Readings</p>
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
