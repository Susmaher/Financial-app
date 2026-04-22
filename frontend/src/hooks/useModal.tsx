import { create } from "zustand";
import type { getTransactionRequest } from "../types/transactions";

interface ModalState {
    modalName: string | null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    modalData: any | null;
    modalMode: "view" | "edit" | null;
    setModalMode: (mode: "view" | "edit" | null) => void;
    openModal: (name: string, data?: getTransactionRequest | null) => void;
    closeModal: () => void;
}

export const useModal = create<ModalState>((set) => ({
    modalName: null,
    modalData: null,
    modalMode: "view",
    setModalMode: (mode) => set({ modalMode: mode }),
    openModal: (name: string, data = null) =>
        set({ modalName: name, modalData: data }),
    closeModal: () =>
        set({ modalName: null, modalData: null, modalMode: null }),
}));
