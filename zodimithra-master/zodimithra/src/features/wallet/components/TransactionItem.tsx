import React from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import type { Transaction } from '@/types/wallet/wallet-types';
import { useTranslation } from 'react-i18next';

interface TransactionItemProps {
    transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
    const { t } = useTranslation();

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <div className="bg-white rounded-xl p-4 flex items-center justify-between "
            style={{ boxShadow: '0px 4px 12px 0px rgba(0, 0, 0, 0.05)' }}>
            <div className="flex items-center gap-4">
                <div className={`w-[40px] h-[40px] rounded-full flex items-center justify-center ${transaction.type === 'deposit' ? 'bg-[#DDAB2C1A] text-[#DDAB2C]' : 'bg-[#EF44441A] text-[#EF4444]'
                    }`}>
                    {transaction.type === 'deposit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div>
                    <p className="font-normal text-[#1A1A1A] text-[12px]">
                        {transaction.meta?.description || t('wallet.myWallet.fallbackTransaction')}
                    </p>
                    <p className="text-[10px] font-normal text-[#757575] mt-0.5">{formatDate(transaction.created_at)}</p>
                </div>
            </div>
            <div className={`font-[400] text-[14px] ${transaction.type === 'deposit' ? 'text-[#DDAB2C]' : 'text-[#EF4444]'
                }`}>
                {transaction.type === 'deposit' ? '+' : ''}{formatCurrency(Math.abs(Number(transaction.amount)))}
            </div>
        </div>
    );
};
