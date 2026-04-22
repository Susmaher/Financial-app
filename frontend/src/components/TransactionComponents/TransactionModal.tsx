import { useModal } from "../../hooks/useModal";
import type { getTransactionRequest } from "../../types/transactions";
import { EditTransaction } from "../Forms/EditTransaction";

export function TransactionModal() {
    const { modalData, modalMode } = useModal();
    const transaction = modalData;

    return (
        <>
            {modalMode == "view" || modalMode == null ? (
                <ViewMode
                    id={transaction.id}
                    name={transaction.name}
                    transactionCategory={transaction.transactionCategory}
                    date={transaction.date}
                    amount={transaction.amount}
                    recurring={transaction.recurring}
                />
            ) : (
                <EditMode
                    id={transaction.id}
                    name={transaction.name}
                    transactionCategory={transaction.transactionCategory}
                    date={transaction.date}
                    amount={transaction.amount}
                    recurring={transaction.recurring}
                />
            )}
        </>
    );
}

const ViewMode = (transaction: getTransactionRequest) => {
    const { setModalMode } = useModal();
    return (
        <div onClick={() => setModalMode("edit")}>
            {transaction.amount} VIEW
        </div>
    );
};

const EditMode = (transaction: getTransactionRequest) => {
    const { setModalMode } = useModal();
    return (
        <div onClick={() => setModalMode("view")}>
            <EditTransaction
                id={transaction.id}
                name={transaction.name}
                transactionCategory={transaction.transactionCategory}
                date={transaction.date}
                amount={transaction.amount}
                recurring={transaction.recurring}
            />
        </div>
    );
};
