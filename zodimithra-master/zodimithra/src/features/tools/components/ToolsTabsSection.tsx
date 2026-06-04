import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import loveImg from '@/assets/tools/love_calcu.png';
import gemstoneImg from '@/assets/tools/gem_stone.png';
import mangalImg from '@/assets/tools/mangal_dosh.png';
import panchangImg from '@/assets/tools/panchang copy.png';
import babyImg from '@/assets/tools/baby_names.png';
import vastuImg from '@/assets/tools/vastu.png';
import kundliImg from '@/assets/tools/kundli.png';
import numerologyImg from '@/assets/tools/numerology_new.png';
import freeKundliImg from '@/assets/tools/free_kundly_new.png';
import vivahImg from '@/assets/tools/vivah_muhurt_new.png';
import birthTimeImg from '@/assets/tools/birt_time_new.png';

export default function ToolsTabsSection() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('all');

    const TABS = [
        { id: 'all', label: t('tools.toolsPage.tabs.all') },
        { id: 'tools', label: t('tools.toolsPage.tabs.tools') },
        { id: 'calculators', label: t('tools.toolsPage.tabs.calculators') },
        { id: 'readings', label: t('tools.toolsPage.tabs.readings') },
        { id: 'premiumServices', label: t('tools.toolsPage.tabs.premiumServices') },
    ] as const;

    const ALL_TOOLS = [
        { id: 'love-calculator', label: t('tools.toolsPage.tools.loveCalculator'), category: 'calculators', icon: loveImg, path: '/tools/love-calculator', bgColor: 'bg-[#F39764]' },
        { id: 'gemstone-finder', label: t('tools.toolsPage.tools.gemstoneFinder'), category: 'tools', icon: gemstoneImg, path: '/tools/gemstone-finder', bgColor: 'bg-[#C3DFD6]' },
        { id: 'mangal-dosh', label: t('tools.toolsPage.tools.mangalDosh'), category: 'calculators', icon: mangalImg, path: '/tools/mangal-dosha', bgColor: 'bg-[#A4BAEC]' },
        { id: 'panchang', label: t('tools.toolsPage.tools.panchang'), category: 'readings', icon: panchangImg, path: '/tools/panchang', bgColor: 'bg-[#CEA5EC]' },
        { id: 'baby-names', label: t('tools.toolsPage.tools.babyNames'), category: 'tools', icon: babyImg, path: '/tools/baby-names', bgColor: 'bg-[#DFD3A0]' },
        { id: 'vastu-compass', label: t('tools.toolsPage.tools.vastuCompass'), category: 'tools', icon: vastuImg, path: '/tools/vastu-compass', bgColor: 'bg-[#F6A9AB]' },
        { id: 'kundli-match', label: t('tools.toolsPage.tools.kundliMatch'), category: 'calculators', icon: kundliImg, path: '/tools/kundli-match', bgColor: 'bg-[#F39764]' },
        { id: 'numerology', label: t('tools.toolsPage.tools.numerologyServices'), category: 'premiumServices', icon: numerologyImg, path: '/numerology', bgColor: 'bg-[#C3DFD6]', isPremium: true },
        { id: 'free-kundli', label: t('tools.toolsPage.tools.freeKundli'), category: 'readings', icon: freeKundliImg, path: '/tools/free-kundli', bgColor: 'bg-[#A4BAEC]' },
        { id: 'vivah-muhurth', label: t('tools.toolsPage.tools.vivahMuhurthConsultation'), category: 'premiumServices', icon: vivahImg, path: '/tools/muhurth-finder', bgColor: 'bg-[#CEA5EC]', isPremium: true },
        { id: 'birth-time', label: t('tools.toolsPage.tools.birthTimeRectification'), category: 'premiumServices', icon: birthTimeImg, path: '/astrology', bgColor: 'bg-[#DFD3A0]', isPremium: true },
    ] as const;

    const filteredTools = activeTab === 'all'
        ? ALL_TOOLS
        : ALL_TOOLS.filter(tool => tool.category === activeTab);

    return (
        <div className="px-5 mb-10">
            {/* Tabs Header */}
            <div className="flex overflow-x-auto hide-scrollbar mb-5 gap-4 bg-white rounded-[14px] py-2 px-2.5">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`whitespace-nowrap pb-1 border-b-2 text-[14px] transition-colors ${activeTab === tab.id
                            ? 'border-text-primary text-text-primary font-bold'
                            : 'border-transparent text-text-secondary font-medium'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-3">
                {filteredTools.map((tool) => (
                    <div
                        key={tool.id}
                        className={`${tool.bgColor} rounded-[14px] p-3 flex flex-col justify-between h-[110px] relative overflow-hidden`}
                        onClick={() => navigate(tool.path)}
                    >
                        {/* Premium Star Badge */}
                        {tool.isPremium && (
                            <div className="absolute top-0 right-0 bg-gradient-to-br from-[#8C2314] to-[#B23812] w-[42px] h-[42px] rounded-bl-full flex items-start justify-end pt-1.5 pr-1.5">
                                <Star size={16} fill="#EBB863" className="text-[#EBB863] border-none" strokeWidth={1.5} />
                            </div>
                        )}

                        <div className="w-full flex justify-start mt-1 pl-1">
                            <img src={tool.icon} alt={tool.label} className="h-[42px] w-auto object-contain" />
                        </div>
                        <div className="w-full text-left mt-auto">
                            <p className="text-[12px] text-[#2A0B07] leading-tight font-medium">{tool.label}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
