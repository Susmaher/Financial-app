import type { JSX } from "react";
import { useModal } from "../hooks/useModal";
import { Modal } from "./Modal";
import { CreateTransaction } from "./Forms/CreateTransaction";
import { TransactionModal } from "./TransactionComponents/TransactionModal";
import { CreateBudget } from "./Forms/CreateBudget";

export function ModalManager(): JSX.Element | null {
    const { modalName, modalData, closeModal, modalMode } = useModal();

    if (!modalName) return null;
    let title: string;
    let description: string | undefined;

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
        case "detailed-transaction":
            switch (modalMode) {
                case "edit":
                    title = "Edit transaction";
                    break;
                case "delete":
                    title = `Delete '${modalData?.name}'`;
                    description =
                        "Are you sure you want to delete this transaction? This action cannot be reversed, and all the data inside it will be removed forever.";
                    break;
                default:
                    title = modalData?.name;
            }
            return (
                <Modal
                    isModalOpen={true}
                    onClose={closeModal}
                    title={title}
                    description={description ? description : undefined}
                    form={<TransactionModal />}
                />
            );
        case "create-budget":
            return (
                <Modal
                    isModalOpen={true}
                    onClose={closeModal}
                    title="Add New Budget"
                    description="Choose a category to set a spending budget. These
            categories can help you monitor spending."
                    form={<CreateBudget />}
                />
            );
        default:
            return null;
    }
}
