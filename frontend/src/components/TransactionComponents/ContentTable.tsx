import type { JSX } from "react";
import useTransactionFilter from "../../context/TransactionCtx/useTransaction";
import { GetAllTransactions } from "../../hooks/useTransactionsStore";

export function ContentTable(): JSX.Element {
    const sortBy = useTransactionFilter((state) => state.sortBy);
    const category = useTransactionFilter((state) => state.category);

    const { data, isLoading, isError, error } = GetAllTransactions(
        category,
        sortBy,
    );

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div
                style={{
                    display: "flex",
                    padding: "12px 16px",
                    gap: "32px",
                    justifyContent: "space-between",
                    borderBottom: "1px solid var(--grey-100)",
                    maxHeight: "42px",
                }}
            >
                <p
                    className="text-preset-5"
                    style={{
                        color: "var(--grey-500)",
                        flexBasis: "428px",
                        flexShrink: 1,
                        minWidth: "180px",
                    }}
                >
                    Recipient/Sender
                </p>
                <div style={{ display: "contents" }}>
                    <p
                        className="text-preset-5"
                        style={{ color: "var(--grey-500)" }}
                    >
                        Category
                    </p>
                    <p
                        className="text-preset-5"
                        style={{
                            color: "var(--grey-500)",
                            textWrap: "nowrap",
                        }}
                    >
                        Transaction Date
                    </p>
                    <p
                        className="text-preset-5"
                        style={{
                            color: "var(--grey-500)",
                            width: "200px",
                            textAlign: "right",
                        }}
                    >
                        Amount
                    </p>
                </div>
            </div>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                }}
            >
                {isLoading ? (
                    <p>Loading...</p>
                ) : isError ? (
                    <p>{`${error}`}</p>
                ) : (
                    data?.map((transaction, i) => {
                        const date = new Date(transaction.date);
                        return (
                            <div key={transaction.id}>
                                <div
                                    style={{
                                        display: "flex",
                                        padding: "12px 16px",
                                        gap: "32px",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        maxHeight: "40px",
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "16px",
                                            flexBasis: "428px",
                                            flexShrink: 1,
                                            minWidth: "180px",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        <figure
                                            style={{
                                                width: "40px",
                                                height: "40px",
                                                overflow: "hidden",
                                                borderRadius: "50%",
                                                padding: "5px",
                                            }}
                                        >
                                            <img
                                                src={`./assets/images/avatars/${transaction.transactionCategory.toLocaleLowerCase().replace(" ", "-")}.svg`}
                                                alt=""
                                                style={{ maxWidth: "100%" }}
                                            />
                                        </figure>
                                        <p className="text-preset-4-bold">
                                            {transaction.name}
                                        </p>
                                    </div>
                                    <div style={{ display: "contents" }}>
                                        <p
                                            className="text-preset-5"
                                            style={{
                                                color: "var(--grey-500)",
                                                textWrap: "nowrap",
                                            }}
                                        >
                                            {transaction.transactionCategory}
                                        </p>
                                        <p
                                            className="text-preset-5"
                                            style={{
                                                textWrap: "nowrap",
                                                color: "var(--grey-500)",
                                            }}
                                        >
                                            {date
                                                .toUTCString()
                                                .substring(5, 16)}
                                        </p>
                                        <p
                                            className="text-preset-4-bold"
                                            style={{
                                                width: "200px",
                                                textAlign: "right",
                                                color:
                                                    transaction.amount > 0
                                                        ? "var(--green)"
                                                        : "inherit",
                                            }}
                                        >
                                            {new Intl.NumberFormat("us-US", {
                                                style: "currency",
                                                currency: "USD",
                                            }).format(transaction.amount)}
                                        </p>
                                    </div>
                                </div>
                                {data.length - 1 != i && (
                                    <p
                                        style={{
                                            position: "relative",
                                            top: "8px",
                                            width: "100%",
                                            borderTop:
                                                "1px solid var(--grey-100)",
                                        }}
                                    ></p>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
