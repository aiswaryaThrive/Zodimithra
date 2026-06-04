export interface DepositReq{
    amount: number
}

export interface Deposit{
    message:string;
    balance:number
}

export interface TransactionsResponse {
    current_page: number;
    data: Transactions[];
  }
 export interface Transactions {
    id: number;
    payable_type: string;
    payable_id: number;
    wallet_id: number;
    type: string;
    amount: number;
    confirmed: boolean;
    meta: Meta;
    uuid: string;
    created_at: string;
    updated_at: string;
    deleted_at?: string;
  }
  interface Meta {
    description: string;
  }