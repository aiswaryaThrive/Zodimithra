export interface Transaction {
    id: number;
    payable_id: number;
    amount: string | number;
    type: string;
    meta?: {
        description?: string;
    };
    created_at: string;
}

export interface UserCardDetail {
    card_holder_name: string;
    last_four: string;
    card_type?: string;
}

export interface WalletBalanceResponse {
    balance: number;
    balance_formatted: string;
    currency: string;
    is_customer: boolean;
    card?: UserCardDetail | null;
}

export interface WalletTransactionsResponse {
    status: boolean;
    data: Transaction[];
}
