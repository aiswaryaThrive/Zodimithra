import React from 'react';
import { useTranslation } from 'react-i18next';
import Kungfu from "@/assets/healing/kungfu.png"

export default function HealingHero() {
    const { t } = useTranslation();
    const defaultTags = [
        t('wellBeing.healingPage.hero.theta'),
        t('wellBeing.healingPage.hero.pranic'),
        t('wellBeing.healingPage.hero.reiki')
    ];

    return (
        <div className="px-2.5 mt-4">
            <div className="bg-[#325D4F] rounded-2xl p-4 relative overflow-hidden flex flex-col gap-3 min-h-[220px] justify-center relative">
                <div className='absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center'>
                    <img src={Kungfu} className='h-24 w-24' alt="" />
                </div>
                {/* Yin Yang Logo/Icon Placeholder */}
                <div className="relative z-10 w-full max-w-[70%]">
                    <span className="text-[10px] font-normal text-white/80 tracking-widest uppercase mb-1">
                        {t('wellBeing.healingPage.hero.tag')}
                    </span>
                    <h2 className="text-lg font-serif  font-medium text-white leading-relaxed mt-2" dangerouslySetInnerHTML={{ __html: t('wellBeing.healingPage.hero.title') }} />
                    <p className="text-xs text-white/70 font-medium font-light mt-3 leading-relaxed">
                        {t('wellBeing.healingPage.hero.description')}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        {defaultTags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1.5 rounded-full bg-white/20 text-xs font-medium text-white "
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
