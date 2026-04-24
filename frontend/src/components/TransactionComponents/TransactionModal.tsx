import { useModal } from "../../hooks/useModal";
import { DeleteTransaction } from "../Forms/DeleteTransaction";
import { EditTransaction } from "../Forms/EditTransaction";
import { ViewTransactionDetails } from "./ViewTransactionDetails";

export function TransactionModal() {
    const { modalData, modalMode } = useModal();
    const transaction = modalData;
    const id: number = transaction.id;

    switch (modalMode) {
        case "edit":
            return (
                <EditTransaction
                    id={transaction.id}
                    name={transaction.name}
                    transactionCategory={transaction.transactionCategory}
                    date={transaction.date}
                    amount={transaction.amount}
                    recurring={transaction.recurring}
                />
            );
        case "delete":
            return <DeleteTransaction id={id} />;
        default:
            return (
                <ViewTransactionDetails
                    id={transaction.id}
                    name={transaction.name}
                    transactionCategory={transaction.transactionCategory}
                    date={transaction.date}
                    amount={transaction.amount}
                    recurring={transaction.recurring}
                />
            );
    }
}
