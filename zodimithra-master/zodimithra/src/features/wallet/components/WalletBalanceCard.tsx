import type { UserCardDetail } from '@/types/wallet/wallet-types';
import { Sparkle } from 'lucide-react';
import sparkle from '@/assets/wallet/Container.png';
import { useTranslation } from 'react-i18next';

interface WalletBalanceCardProps {
    balance: number;
    isLoading: boolean;
    userName: string;
    card?: UserCardDetail | null;
}

export const WalletBalanceCard: React.FC<WalletBalanceCardProps> = ({ balance, isLoading, userName, card }) => {
    const { t } = useTranslation();

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div
            style={{
                background: 'linear-gradient(115.11deg, #AE8213 0%, #DDAB2C 45%, #E0C685 77%, #DDAB2C 100%)',
                boxShadow: '0px 4px 20px -4px rgba(221, 171, 44, 0.3)',
                borderRadius: 16,
            }}
            className="relative overflow-hidden p-8 mb-4 flex flex-col justify-between"
        >
            {/* Shine effect */}
            <div className="absolute top-0 -right-[20px] w-32 h-32 bg-white/20 rounded-full blur-3xl -mr-16 -mt-16"></div>

            <div>
                <p className="text-[12px] font-[500] tracking-[0.1em] text-[#FFFCF5]">{t('wallet.myWallet.currentBalance')}</p>
                <h2 className="text-[30px]  font-Sofia-Sans font-[500] text-white mb-3">
                    {isLoading ? '...' : formatCurrency(balance)}
                </h2>
            </div>

            <div className="flex justify-between items-end">
                <div className="flex flex-col">
                    <span className="text-[14px] font-medium text-[#FFFCF5] ">
                        {card?.card_holder_name}
                    </span>
                    <span className="text-[12px] font-mono tracking-widest text-[#FFFCF5]">
                        {card?.last_four}
                    </span>
                </div>
                <div className="absolute top-6 right-6   ">
                    {/* <Sparkle size={24} color="#e9d7a7" fill="#e9d7a7" /> */}
                    <img src={sparkle} alt="Sparkle" className="w-[21px] h-[32px]" />
                </div>
            </div>
        </div>
    );
};
