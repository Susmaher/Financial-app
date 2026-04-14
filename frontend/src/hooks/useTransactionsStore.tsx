import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import type { getTransactionRequest } from "../types/transactions";

export const GetAllTransactions = (category?: string, sortBy?: string) => {
    return useQuery<getTransactionRequest[]>({
        queryKey: ["transactions", category, sortBy],
        queryFn: async () => {
            const params = sortBy
                ? category
                    ? { category: category, sortBy: sortBy }
                    : { sortBy: sortBy }
                : category
                  ? { category: category }
                  : {};
            const response = await api.get("/transaction/get", { params });
            return response.data;
        },
    });
};
