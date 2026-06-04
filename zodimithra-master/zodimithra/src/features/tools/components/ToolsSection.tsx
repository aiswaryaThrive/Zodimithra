import { ChevronDown, ChevronUp } from 'lucide-react';
import ToolCard from './ToolCard';
import { useState } from 'react';
import dailyPoojaImg from '@/assets/tools/dailypooja.png';
import vastuImg from '@/assets/tools/vastu.png';
import numerologyImg from '@/assets/tools/numerology.png';
import tarotImg from '@/assets/tools/tarot.png';
import starWalkImg from '@/assets/tools/starwalk.png';
import babyNamesImg from '@/assets/tools/babynames.png';


const toolsList = [
    // { label: 'Daily Poojas', icon: dailyPoojaImg },
    { label: 'Vastu Compass', icon: vastuImg, path: '/tools/vastu-compass' },
    // { label: 'Numerology', icon: numerologyImg },
    // { label: 'Tarot', icon: tarotImg },
    // { label: 'Star Walk', icon: starWalkImg },
    { label: 'Baby Names', icon: babyNamesImg, path: "/tools/baby-names" },
];

export default function ToolsSection() {
    const [showAll, setShowAll] = useState(false);

    // Only display first 6 initially, or all if showAll is true
    const displayedTools = showAll ? toolsList : toolsList.slice(0, 6);


    return (
        <div className="px-5 mb-8">
            <div className="flex justify-between items-center mb-4">
                <p className="text-md font-bold text-text-primary">Tools</p>
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="text-xs text-text-secondary flex items-center hover:text-text-primary transition-colors"
                >
                    {showAll ? 'Show Less' : 'Show All'}
                    {showAll ? <ChevronUp size={16} className="ml-1" /> : <ChevronDown size={16} className="ml-1" />}
                </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {displayedTools.map((tool, index) => (
                    <ToolCard
                        key={index}
                        icon={tool.icon}
                        label={tool.label}
                        path={tool.path}
                    />
                ))}
            </div>
        </div>
    );
}
