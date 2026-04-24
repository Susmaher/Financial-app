import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import type { getTransactionResponse } from "../types/transactions";

export const GetAllTransactions = (
    category?: string,
    sortBy?: string,
    page?: number,
    pageSize?: number,
    name?: string,
) => {
    return useQuery<getTransactionResponse[]>({
        queryKey: ["transactions", category, sortBy, page, pageSize, name],
        queryFn: async () => {
            const params: Record<string, string | number | undefined> = {
                page,
                pageSize,
            };
            if (sortBy) params.sortBy = sortBy;
            if (category) params.category = category;
            if (name && name.trim() !== "") params.name = name;

            const response = await api.get("/transaction/get", { params });
            return response.data;
        },
    });
};
