import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@/features/shared/components/AppBar';
import { QuickAmountChips } from '../components/QuickAmountChips';
import { useNativeApp } from '@/context/NativeAppContext';
import  rupee from '@/assets/wallet/rupee.png';
import { useTranslation } from 'react-i18next';

const PREDEFINED_AMOUNTS = [100, 500, 1000, 1500];

export default function AddMoneyPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const [amount, setAmount] = useState<string>('');
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    if (showPayments === false) {
        return null;
    }

    const handleProceed = () => {
        const numAmount = parseInt(amount);
        if (isNaN(numAmount) || numAmount <= 0) return;

        navigate('/wallet/payment', { state: { amount: numAmount, source: 'wallet' } });
    };

    return (
        <div
            className="min-h-screen flex flex-col font-sans"
            style={{
                paddingTop: isNativeApp ? statusBarHeight + 90 : 100,
                background: 'linear-gradient(180deg, #FFEEDE 0%, #FFF3E0 50%, #DEEBFF 100%)',
            }}
        >
            <AppBar showBackButton title={t('wallet.addMoney.title')} rounded={false} shadow={false} />

            <main className="flex-1 px-8  flex flex-col items-center">
                <p className="text-[14px] font-medium text-text-primary mb-8">{t('wallet.addMoney.enterAmount')}</p>

                <div className="flex items-center justify-center gap-2 border-b border-text-primary  mb-8 w-full max-w-[200px] mx-auto focus-within:border-accent-primary transition-colors">
                    <img src={rupee} alt="rupee" className="w-4 h-4" />
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        // placeholder="500"
                        style={{ width: `${Math.max(amount.length || 3, 3)}ch` }}
                        className=" bg-transparent border-none outline-none text-[24px] font-Montserrat font-semibold text-text-primary  "
                    />
                </div>

                <QuickAmountChips
                    amounts={PREDEFINED_AMOUNTS}
                    selectedAmount={amount}
                    onSelect={setAmount}
                />

                {/* Submit Button */}
                <button
                    onClick={handleProceed}
                    disabled={!amount || parseInt(amount) <= 0}
                    style={{
                        boxShadow: '0px 4px 20px -4px #DDAB2C4D',
                    }}
                    className={`w-full  py-4 font-semibold text-[14px]  ${!amount || parseInt(amount) <= 0 ? 'bg-[#D1A45C] text-[#2A0B07] rounded-[12px]' : 'bg-[#2A0B07] text-white rounded-[20px]' }`}
                >
                    {t('wallet.addMoney.proceed')}
                </button>
            </main>
        </div>
    );
}
