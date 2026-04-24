import { useModal } from "../../hooks/useModal";
import type { getTransactionResponse } from "../../types/transactions";
import IconDelete from "../../assets/icon-delete.svg?react";
import IconEdit from "../../assets/icon-edit.svg?react";
import "../../styles/transactionPage/viewtransactiondetails.css";

export function ViewTransactionDetails(transaction: getTransactionResponse) {
    const { setModalMode } = useModal();

    return (
        <div>
            <div className="detail-row">
                <p className="text-preset-4-bold detail-label">Category</p>
                <div className="category-display">
                    <img
                        src={`./assets/images/avatars/${transaction.transactionCategory.toLocaleLowerCase().replace(" ", "-")}.svg`}
                        alt=""
                        className="category-icon"
                    />
                    <p className="text-preset-4 detail-value">
                        {transaction.transactionCategory}
                    </p>
                </div>
            </div>
            <div className="detail-row">
                <p className="text-preset-4-bold detail-label">Date</p>
                <p className="text-preset-4 detail-value">
                    {new Date(transaction.date).toUTCString().substring(5, 16)}
                </p>
            </div>
            <div className="detail-row">
                <p className="text-preset-4-bold detail-label">Amount</p>
                <p className="text-preset-4 detail-value">
                    {new Intl.NumberFormat("us-US", {
                        style: "currency",
                        currency: "USD",
                    }).format(transaction.amount)}
                </p>
            </div>
            <div className="detail-row">
                <p className="text-preset-4-bold detail-label">Recurring</p>
                <p className="text-preset-4 detail-value">
                    {transaction.recurring ? "Yes" : "No"}
                </p>
            </div>
            <div className="buttons-container">
                <div
                    className="button-secondary action-button"
                    onClick={() => setModalMode("edit")}
                >
                    <IconEdit className="category-icon" />
                    Edit transaction
                </div>

                <div
                    className="button-secondary action-button"
                    onClick={() => setModalMode("delete")}
                >
                    <IconDelete className="category-icon" />
                    Delete transaction
                </div>
            </div>
        </div>
    );
}
