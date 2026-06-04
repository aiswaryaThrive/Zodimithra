import { baseApi } from '@/config/base-api';
import type { Transaction, WalletBalanceResponse } from '@/types/wallet/wallet-types';

export const walletApi = baseApi
    .enhanceEndpoints({ addTagTypes: ['Wallet'] })
    .injectEndpoints({
        endpoints: (builder) => ({
            getWalletBalance: builder.query<WalletBalanceResponse, void>({
                query: () => ({ url: '/wallet/balance', method: 'GET' }),
                providesTags: ['Wallet'],
            }),
            getWalletTransactions: builder.query<Transaction[], void>({
                query: () => ({ url: '/wallet/transactions', method: 'GET' }),
                transformResponse: (res: any) => {
                    // Laravel pagination returns data in .data
                    return Array.isArray(res.data) ? res.data : (Array.isArray(res) ? res : []);
                },
                providesTags: ['Wallet'],
            }),
            depositMoney: builder.mutation<{ message: string; balance: number }, { amount: number }>({
                query: (data) => ({
                    url: '/wallet/deposit',
                    method: 'POST',
                    data,
                }),
                invalidatesTags: ['Wallet'],
            }),
        }),
    });

export const {
    useGetWalletBalanceQuery,
    useGetWalletTransactionsQuery,
    useDepositMoneyMutation,
} = walletApi;
