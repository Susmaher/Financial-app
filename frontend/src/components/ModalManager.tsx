import type { JSX } from "react";
import { useModal } from "../hooks/useModal";
import { Modal } from "./Modal";
import { CreateTransaction } from "./Forms/CreateTransaction";
import { TransactionModal } from "./TransactionComponents/TransactionModal";

export function ModalManager(): JSX.Element | null {
    const { modalName, modalData, closeModal, modalMode } = useModal();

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
        case "view-transaction-details":
            return (
                <Modal
                    isModalOpen={true}
                    onClose={closeModal}
                    title={
                        modalMode == "view" || modalMode == null
                            ? modalData?.name
                            : "Edit transaction"
                    }
                    form={<TransactionModal />}
                />
            );
        default:
            return null;
    }
}
