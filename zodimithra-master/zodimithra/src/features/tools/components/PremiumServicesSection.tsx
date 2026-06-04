import ToolCard from './ToolCard';
import MuhurthIcon from './icons/MuhurthIcon';
import birthTimeImg from '@/assets/tools/birthtime.png';
import numerologyImg from '@/assets/tools/numerologyreport.png';

const premiumServices = [
    { label: 'Vivah Muhurth consultation', icon: <MuhurthIcon />, isPremium: true, path: '/tools/muhurth-finder' },
    { label: 'Birth time', icon: birthTimeImg, isPremium: true, path: '/astrology' },
    { label: 'Numerology Report', icon: numerologyImg, isPremium: true, path: '/numerology' },
];

export default function PremiumServicesSection() {
    return (
        <div className="px-5 mb-8">
            <div className="flex justify-between items-center mb-4">
                <p className="text-md font-bold text-text-primary">Premium Services</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {premiumServices.map((item, index) => (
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
