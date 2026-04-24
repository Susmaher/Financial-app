export interface createTransactionRequest {
    name: string;
    transactionCategory: string;
    date: Date;
    amount: number;
    recurring: boolean;
}

export interface editTransactionRequest {
    id: number;
    name: string;
    transactionCategory: string;
    date: Date;
    amount: number;
    recurring: boolean;
}

export interface getTransactionResponse {
    id: number;
    name: string;
    transactionCategory: string;
    date: Date;
    amount: number;
    recurring: boolean;
}
