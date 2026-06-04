import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useGetWalletBalanceQuery, useGetWalletTransactionsQuery } from '@/store/wallet/api/wallet-api';
import type { UserCardDetail } from '@/types/wallet/wallet-types';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import AppBar from '@/features/shared/components/AppBar';
import { WalletBalanceCard } from '../components/WalletBalanceCard';
import { TransactionList } from '../components/TransactionList';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';

export default function MyWalletPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const fromPayment = (location.state as { fromPayment?: boolean } | null)?.fromPayment;
    const { data: walletData, isLoading: isBalanceLoading, refetch: refetchBalance } = useGetWalletBalanceQuery();
    const { data: transactions = [], isLoading: isTransactionsLoading, refetch: refetchTransactions } = useGetWalletTransactionsQuery();
    const user = useSelector((state: RootState) => state.auth.user);
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();

    useEffect(() => {
        if (showPayments === false) {
            navigate('/home', { replace: true });
        }
    }, [showPayments, navigate]);

    if (showPayments === false) {
        return null;
    }

    useEffect(() => { window.scrollTo(0, 0); }, []);
    useEffect(() => {
        refetchBalance();
        refetchTransactions();
    }, [refetchBalance, refetchTransactions]);

    if (isBalanceLoading && !walletData) {
        return <GlobalLoader />;
    }

    return (
        <div
            className="min-h-screen flex flex-col font-sans pb-10"
            style={{
                paddingTop: isNativeApp ? statusBarHeight + 60 : 70,
                background: 'linear-gradient(180deg, #FFEEDE 0%, #FFF3E0 50%, #DEEBFF 100%)',
            }}
        >
            <AppBar
                showBackButton
                title={t('wallet.myWallet.title')}
                rounded={false}
                shadow={false}
                onBack={fromPayment ? () => navigate(-3) : undefined}
            />

            <main className="flex-1 px-6 ">
                <WalletBalanceCard
                    balance={walletData?.balance || 0}
                    card={walletData?.card}
                    isLoading={isBalanceLoading}
                    userName={user?.name || 'User'}
                />

                {/* Add Money Button */}
                <button
                    onClick={() => navigate('/wallet/add-money')}
                    style={{
                        background: 'linear-gradient(115.11deg, #AE8213 -10%, #DDAB2C 10%, #E0C685 50%, #DDAB2C 90%)',
                        boxShadow: '0px 4px 20px -4px #DDAB2C4D',
                        borderRadius: 16,
                    }}
                    className="w-full py-4 text-white font-semibold text-[12px] flex items-center justify-center gap-2 mb-6 active:scale-[0.98] transition-transform"
                >
                    <Plus size={16} strokeWidth={2} />
                    {t('wallet.myWallet.addMoney')}
                </button>

                <TransactionList
                    transactions={transactions}
                    isLoading={isTransactionsLoading}
                />
            </main>
        </div>
    );
}
