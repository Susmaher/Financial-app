import { create } from "zustand";

type TransactionCategoryFilter = {
    name: string | null;
    setName: (name: string) => void;
    category: string;
    setCategory: (category: string) => void;
    sortBy: string;
    setSortBy: (sortBy: string) => void;
};

const useTransactionFilter = create<TransactionCategoryFilter>((set) => {
    return {
        name: null,
        setName: (name) => set({ name }),
        category: "All Transactions",
        setCategory: (category) => set({ category }),
        sortBy: "Latest",
        setSortBy: (sortBy) => set({ sortBy }),
    };
});

export default useTransactionFilter;
