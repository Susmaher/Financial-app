import { create } from "zustand";

interface ModalState {
    modalName: string | null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    modalData: any | null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    openModal: (name: string, data?: any) => void;
    closeModal: () => void;
}

export const useModal = create<ModalState>((set) => ({
    modalName: null,
    modalData: null,
    openModal: (name: string, data = null) =>
        set({ modalName: name, modalData: data }),
    closeModal: () => set({ modalName: null, modalData: null }),
}));
