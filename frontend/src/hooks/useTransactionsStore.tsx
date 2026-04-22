import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import type { getTransactionRequest } from "../types/transactions";

export const GetAllTransactions = (
    category?: string,
    sortBy?: string,
    page?: number,
    pageSize?: number,
) => {
    return useQuery<getTransactionRequest[]>({
        queryKey: ["transactions", category, sortBy, page, pageSize],
        queryFn: async () => {
            const params: Record<string, string | number | undefined> = {
                page,
                pageSize,
            };
            if (sortBy) params.sortBy = sortBy;
            if (category) params.category = category;

            const response = await api.get("/transaction/get", { params });
            return response.data;
        },
    });
};
