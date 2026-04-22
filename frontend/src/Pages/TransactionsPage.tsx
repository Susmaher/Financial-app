import { type JSX } from "react";
import Title from "../components/Title";
import { ContentTable } from "../components/TransactionComponents/ContentTable";
import { useModal } from "../hooks/useModal";

export default function TransactionsPage(): JSX.Element {
    const { openModal } = useModal();

    return (
        <main
            style={{
                padding: "32px 40px",
                gap: "32px",
                display: "flex",
                flexDirection: "column",
                height: "100%",
            }}
        >
            <Title titleName="Transactions" />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h1 className="text-preset-1">Transactions</h1>
                <button
                    className="button-primary"
                    style={{
                        width: "fit-content",
                        padding: "12px",
                    }}
                    onClick={() => openModal("create-transaction")}
                >
                    + New Transaction
                </button>
            </div>
            <ContentTable />
        </main>
    );
}
