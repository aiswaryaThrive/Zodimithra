import { Sparkles, Wand2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PremiumBanner() {
    const navigate = useNavigate()
    return (
        <section className="bg-gradient-to-br from-[#B13DC3] to-[#F5307F] text-white p-[25px] rounded-[20px] mb-5 shadow-[0_4px_15px_rgba(187,138,105,0.05)]"
        >
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-white font-sans text-[1.15rem] font-medium m-0">Unlock Premium</h2>
                <Sparkles size={24} color="#fcd600ff" />
            </div>
            <p className="text-[0.85rem] text-white/90 mb-5 m-0">AI Astrologer, Personal Reports & Live Sessions</p>

            <button className="w-full bg-white text-[#9333EA] p-[14px] text-sm font-normal rounded-lg cursor-pointer border-none tracking-wide"
                onClick={() => { navigate("/home/premium") }}>
                Explore Premium Features
            </button>
        </section>
    );
}
