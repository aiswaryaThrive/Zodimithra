import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import mantrasImg from '@/assets/well-being/mantra.png';
import healingImg from '@/assets/well-being/healing.jpg';
import poojaBookingImg from '@/assets/well-being/pooja.jpg';
import vastuSastraImg from '@/assets/well-being/vastusastra.jpg';
import dyaanImg from '@/assets/well-being/dyaan.png'

export default function CategoriesSection() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const staticCategories = [
        {
            id: 1,
            tag: t('wellBeing.categories.items.mantras.tag'),
            title: t('wellBeing.categories.items.mantras.title'),
            subtitle: t('wellBeing.categories.items.mantras.subtitle'),
            image: mantrasImg,
            route: '/well-being/mantras'
        },
        {
            id: 2,
            tag: t('wellBeing.categories.items.healing.tag'),
            title: t('wellBeing.categories.items.healing.title'),
            subtitle: t('wellBeing.categories.items.healing.subtitle'),
            image: healingImg,
            route: '/well-being/healing'
        },
        {
            id: 3,
            tag: t('wellBeing.categories.items.epooja.tag'),
            title: t('wellBeing.categories.items.epooja.title'),
            subtitle: t('wellBeing.categories.items.epooja.subtitle'),
            image: poojaBookingImg,
            route: '/well-being/epooja'
        },
        {
            id: 4,
            tag: t('wellBeing.categories.items.vastu.tag'),
            title: t('wellBeing.categories.items.vastu.title'),
            subtitle: t('wellBeing.categories.items.vastu.subtitle'),
            image: vastuSastraImg,
            route: '/well-being/vastu'
        },
        {
            id: 5,
            tag: t('wellBeing.categories.items.dyaan.tag'),
            title: t('wellBeing.categories.items.dyaan.title'),
            subtitle: t('wellBeing.categories.items.dyaan.subtitle'),
            image: dyaanImg,
            route: '/well-being/dyaan'
        }
    ];

    return (
        <div className="px-5 mt-4 mb-8">
            <div className="flex flex-col mb-4">
                <p className="text-md font-semibold text-accent-primary">{t('wellBeing.categories.exploreMore')}</p>
                <p className="text-xs font-light text-text-primary mt-0.5">{t('wellBeing.categories.findPerfect')}</p>
            </div>

            <div className="flex flex-col gap-4">
                {staticCategories.map((cat) => (
                    <div
                        key={cat.id}
                        onClick={() => cat.route && navigate(cat.route)}
                        className="relative w-full h-[180px] rounded-[20px] overflow-hidden cursor-pointer"
                    >
                        {/* Background Image */}
                        <img
                            src={cat.image}
                            alt={cat.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* Gradient Overlay for Text Visibility */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

                        {/* Content */}
                        <div className="absolute bottom-5 left-5 right-5 flex flex-col items-start">
                            <span className="text-[10px] font-bold text-text-light/70 tracking-widest uppercase mb-1">
                                {cat.tag}
                            </span>
                            <p className="text-md font-normal text-text-light font-medium mb-1.5">
                                {cat.title}
                            </p>
                            <p className="text-xs text-text-light/80 font-light">
                                {cat.subtitle}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

