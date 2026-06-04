import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';
import { useDepositMoneyMutation } from '@/store/wallet/api/wallet-api';
import { toast } from 'react-toastify';
import AppBar from '@/features/shared/components/AppBar';
import { PaymentMethodItem } from '../components/PaymentMethodItem';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';
import upiImg from '@/assets/wallet/upi.png';
import creditImg from '@/assets/wallet/credit.png';
import netbankImg from '@/assets/wallet/net.png';
import rupee from '@/assets/wallet/rupee.png';
const PAYMENT_METHODS = [
    {
        id: 'upi',
        title: 'UPI Apps',
        subtitle: 'Phone pay, Google pay, PayTM',
        icon: <img src={upiImg} alt="UPI" className="w-[50px] h-[18px] object-contain" />,
    },
    {
        id: 'card',
        title: 'Credit/Debit Card',
        subtitle: 'Visa/ Mastercard/ Rupay',
        icon: <img src={creditImg} alt="Credit/Debit Card" className="w-[40px] h-[40px] object-contain" />,
    },
    {
        id: 'netbanking',
        title: 'Net Banking',
        subtitle: 'All Major Banks',
        icon: <img src={netbankImg} alt="Net Banking" className="w-[27px] h-[27px] object-contain" />,
    },
];

export default function PaymentOptionPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const location = useLocation();
    const amount = (location.state as any)?.amount || 0;
    const source = (location.state as any)?.source;
    const [selectedMethod, setSelectedMethod] = useState<string>('');
    const [depositMoney, { isLoading }] = useDepositMoneyMutation();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    if (showPayments === false) {
        return null;
    }

    if (isLoading) {
        return <GlobalLoader />;
    }

    const handlePayNow = async () => {
        if (amount <= 0 || !selectedMethod) return;

        try {
            await depositMoney({ amount }).unwrap();
            toast.success(t('wallet.payment.successMessage', { amount: new Intl.NumberFormat('en-IN').format(amount) }));
            source === 'wallet' ? navigate('/wallet', { replace: true, state: { fromPayment: true } }) : navigate(-1);
        } catch (error) {
            console.error('Failed to add money:', error);
            toast.error(t('wallet.payment.errorMessage'));
        }
    };

    if (amount <= 0) {
        return (
            <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center p-6 text-center">
                <p className="text-lg font-medium text-text-primary mb-4">{t('wallet.payment.invalidAmount')}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-2 bg-accent-primary text-white rounded-full"
                >
                    {t('wallet.payment.goBack')}
                </button>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen flex flex-col font-sans"
            style={{
                paddingTop: isNativeApp ? statusBarHeight + 60 : 70,
                background: 'linear-gradient(180deg, #FFEEDE 0%, #FFF3E0 50%, #DEEBFF 100%)',
            }}
        >
            <AppBar showBackButton title={t('wallet.payment.title')} rounded={false} shadow={false} />

            <main className="flex-1 px-6  flex flex-col items-center">
                <p className="text-[14px] font-medium text-black mb-2">{t('wallet.payment.amountToPay')}</p>
                <p className="text-[24px]  font-Montserrat font-bold text-text-primary mb-4">
                    <img src={rupee} alt="Rupee" className="w-4 h-4 inline-block -mt-1" />{new Intl.NumberFormat('en-IN').format(amount)}
                </p>

                {/* Payment Options List */}
                <div className="w-full flex flex-col gap-4 mb-4">
                    {PAYMENT_METHODS.map((method) => (
                        <PaymentMethodItem
                            key={method.id}
                            id={method.id}
                            title={t(`wallet.payment.methods.${method.id}.title`)}
                            subtitle={t(`wallet.payment.methods.${method.id}.subtitle`)}
                            icon={method.icon}
                            isSelected={selectedMethod === method.id}
                            onSelect={setSelectedMethod}
                        />
                    ))}
                </div>

                {/* Security Label */}
                <div className="flex items-center gap-2 text-xs text-text-primary mb-2 font-medium">
                    <Lock size={16} />
                    <span>{t('wallet.payment.sslSecure')}</span>
                </div>

                {/* Pay Button */}
                <button
                    onClick={handlePayNow}
                    disabled={isLoading || !selectedMethod}
                    style={{
                        boxShadow: '0px 4px 20px -4px #DDAB2C4D',
                    }}
                    className={`w-full py-4  font-semibold text-[12px] ${isLoading || !selectedMethod ? 'bg-[#D1A45C] text-[#2A0B07] rounded-[12px]' : 'bg-[#2A0B07] text-[#ECECEC] rounded-[20px]'}`}
                >
                    {isLoading ? t('wallet.payment.processing') : t('wallet.payment.payNow')}
                </button>
            </main>
        </div>
    );
}
