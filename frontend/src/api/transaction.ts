import type { createTransactionRequest } from "../types/transactions";
import api from "./api";

export async function createTransaction(request: createTransactionRequest) {
    const response = await api.post("/transaction/create", request);
    return response.data;
}

export async function getTransactions() {
    const response = await api.get("/transaction/get");
    return response.data;
}
