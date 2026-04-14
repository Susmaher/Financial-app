import { create } from "zustand";

type TransactionCategoryFilter = {
    category: string;
    setCategory: (category: string) => void;
    sortBy: string;
    setSortBy: (sortBy: string) => void;
};

const useTransactionFilter = create<TransactionCategoryFilter>((set) => {
    return {
        category: "All Transactions",
        setCategory: (category) => set({ category }),
        sortBy: "Latest",
        setSortBy: (sortBy) => set({ sortBy }),
    };
});

export default useTransactionFilter;
