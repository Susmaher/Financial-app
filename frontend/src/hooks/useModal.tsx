import { create } from "zustand";
import type { getTransactionResponse } from "../types/transactions";
import type { ModalMode } from "../types/modal";

interface ModalState {
    modalName: string | null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    modalData: any | null;
    modalMode: ModalMode;
    setModalMode: (mode: ModalMode) => void;
    openModal: (name: string, data?: getTransactionResponse | null) => void;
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
