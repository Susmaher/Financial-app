import type { JSX } from "react";
import { useModal } from "../hooks/useModal";
import { Modal } from "./Modal";
import { CreateTransaction } from "./Forms/CreateTransaction";

export function ModalManager(): JSX.Element | null {
    const { modalName, closeModal } = useModal();

    if (!modalName) return null;

    switch (modalName) {
        case "create-transaction":
            return (
                <Modal
                    isModalOpen={true}
                    onClose={closeModal}
                    title="Add New Transaction"
                    description="Enter the details of your new transaction."
                    form={<CreateTransaction />}
                />
            );
        default:
            return null;
    }
}
