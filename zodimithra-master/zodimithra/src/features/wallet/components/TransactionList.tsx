import React from 'react';
import { TransactionItem } from './TransactionItem';
import type { Transaction } from '@/types/wallet/wallet-types';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useTranslation } from 'react-i18next';

interface TransactionListProps {
    transactions: Transaction[];
    isLoading: boolean;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, isLoading }) => {
    const { t } = useTranslation();

    return (
        <div>
            <h3 className="text-[16px] font-[600] text-text-primary mb-5">{t('wallet.myWallet.recentTransactions')}</h3>

            <div className="flex flex-col gap-4">
                {isLoading ? (
                    <GlobalLoader fullScreen={false} />
                ) : transactions.length > 0 ? (
                    transactions.map((tx) => (
                        <TransactionItem key={tx.id} transaction={tx} />
                    ))
                ) : (
                    <div className="py-10 text-center opacity-50 italic text-sm text-text-primary">
                        {t('wallet.myWallet.noTransactions')}
                    </div>
                )}
            </div>
        </div>
    );
};
