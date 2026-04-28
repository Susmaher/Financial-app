import type { createBudgetRequest } from "../types/budgets";
import api from "./api";

export async function createBudget(request: createBudgetRequest) {
    const response = await api.post("/budget/create", request);
    return response.data;
}
