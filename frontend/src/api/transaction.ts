import type {
    createTransactionRequest,
    editTransactionRequest,
} from "../types/transactions";
import api from "./api";

export async function createTransaction(request: createTransactionRequest) {
    const response = await api.post("/transaction/create", request);
    return response.data;
}

export async function editTransaction(request: editTransactionRequest) {
    const response = await api.put("/transaction/edit", request);
    return response.data;
}

export async function deleteTransaction(id: number) {
    const response = await api.delete("/transaction/delete", {
        params: { id },
    });
    return response.data;
}
