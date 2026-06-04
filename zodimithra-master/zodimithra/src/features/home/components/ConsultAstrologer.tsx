import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function ConsultAstrologer() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    return (
        <div className="mb-3">
            <button
                className="w-full bg-bg-dark hover:bg-[#3b1712] transition-colors text-text-light text-sm font-bold py-3.5 rounded-2xl flex items-center justify-center gap-[12px] focus:outline-none"
                onClick={() => navigate('/astrology')}
            >
                <Phone size={18} />
                {t('home.consult')}
            </button>
        </div>
    );
}
