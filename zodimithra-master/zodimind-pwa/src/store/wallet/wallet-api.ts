import { baseApi } from "@/config/base-api";
import { type Deposit, type DepositReq } from "@/types/wallet/wallet";


export const walletApi = baseApi
  .enhanceEndpoints({
    addTagTypes: ["auth"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getWalletBalance: builder.query({
        query: () => ({
          url: "/wallet/balance",
          method: "GET"
        }),
      }),

      getAdminSettings: builder.query({
        query: () => ({
          url: "/admin/settings",
          method: "GET"
        }),
      }),
      depositToWallet: builder.mutation<Deposit, DepositReq>({
        query: (data) => ({
          url: "/wallet/deposit",
          method: "POST",
          data
        }),
      }),
      getTransactions: builder.query({
        query: () => ({
          url: "/wallet/transactions",
          method: "GET"
        }),
      }),



    }),
  });

export const { useGetWalletBalanceQuery, useDepositToWalletMutation, useGetTransactionsQuery } = walletApi;