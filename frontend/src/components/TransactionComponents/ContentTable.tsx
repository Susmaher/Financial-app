import { useEffect, useState, type JSX } from "react";
import useTransactionFilter from "../../context/TransactionCtx/useTransaction";
import CaretLeftIcon from "../../assets/icon-caret-left.svg?react";
import CaretRightIcon from "../../assets/icon-caret-right.svg?react";
import { GetAllTransactions } from "../../hooks/useTransactionsStore";
import api from "../../api/api";
import "../../styles/transactionPage/contentTable.css";
import { InputFieldTop } from "./InputFieldTop";
import { useModal } from "../../hooks/useModal";
import type { getTransactionResponse } from "../../types/transactions";

export function ContentTable(): JSX.Element {
    const sortBy = useTransactionFilter((state) => state.sortBy);
    const category = useTransactionFilter((state) => state.category);
    const [page, setPage] = useState<number>(1);
    const [totalPageCount, setTotalPageCount] = useState<number>(1);
    const pageSize = 10;

    const name = useTransactionFilter((state) => state.name);

    useEffect(() => {
        setPage(1);
    }, [category, sortBy, name]);

    const { data, isLoading, isError, error } = GetAllTransactions(
        category,
        sortBy,
        page,
        pageSize,
        name ?? undefined,
    );

    useEffect(() => {
        async function GetTotalCount() {
            const response = await api.get("/transaction/getCount", {
                params: { category, name: name || undefined },
            });
            //console.log(Math.ceil(response.data / 10));
            setTotalPageCount(Math.ceil(response.data / 10));
        }
        GetTotalCount();
    }, [category, name]);

    const Pagination = (totalPages: number) => {
        return (
            <div className="transaction-pagination-bar">
                <button
                    onClick={() => page > 1 && setPage(page - 1)}
                    className="text-preset-4 transaction-pagination-button"
                >
                    <CaretLeftIcon />
                    Prev
                </button>
                <div className="transaction-pagination-group">
                    {[...Array(totalPages)].map((_, i) => {
                        const pageNumber = i + 1;
                        return (
                            <button
                                key={pageNumber}
                                onClick={() => setPage(pageNumber)}
                                className="text-preset-4 transaction-pagination-page-button"
                                style={{
                                    backgroundColor:
                                        page == pageNumber
                                            ? "var(--grey-900)"
                                            : "var(--white)",
                                    color:
                                        page == pageNumber
                                            ? "var(--white)"
                                            : "inherit",
                                }}
                            >
                                {pageNumber}
                            </button>
                        );
                    })}
                </div>
                <button
                    onClick={() => page < totalPages && setPage(page + 1)}
                    className="text-preset-4 transaction-pagination-button"
                >
                    Next
                    <CaretRightIcon />
                </button>
            </div>
        );
    };

    const { openModal } = useModal();

    const handleNameClick = (transaction: getTransactionResponse) => {
        openModal("detailed-transaction", transaction);
    };

    return (
        <div className="transaction-table-shell">
            <div className="transaction-table-body">
                <InputFieldTop />
                <div className="transaction-table-results">
                    <div className="transactions-grid">
                        <div className="text-preset-5 transaction-table-header-label">
                            Recipient/Sender
                        </div>
                        <div className="text-preset-5 transaction-table-header-label">
                            Category
                        </div>
                        <div className="text-preset-5 transaction-table-header-label">
                            Transaction Date
                        </div>
                        <div className="text-preset-5 transaction-amount transaction-table-header-label">
                            Amount
                        </div>
                        <p className="transaction-separation-line" />
                    </div>
                    {isLoading ? (
                        <p>Loading...</p>
                    ) : isError ? (
                        <p>{`${error}`}</p>
                    ) : (
                        data?.map((transaction, i) => {
                            const date = new Date(transaction.date);
                            return (
                                <div
                                    key={transaction.id}
                                    className="transactions-grid"
                                >
                                    <div className="transaction-row-summary">
                                        <figure className="transaction-avatar-frame">
                                            <img
                                                src={`./assets/images/avatars/${transaction.transactionCategory.toLocaleLowerCase().replace(" ", "-")}.svg`}
                                                alt=""
                                                className="transaction-avatar-image"
                                            />
                                        </figure>
                                        <p
                                            className="text-preset-4-bold transaction-name"
                                            onClick={() =>
                                                handleNameClick(transaction)
                                            }
                                        >
                                            {transaction.name}
                                        </p>
                                    </div>
                                    <div className="text-preset-5 transaction-table-header-label">
                                        {transaction.transactionCategory}
                                    </div>
                                    <div className="text-preset-5 transaction-table-header-label">
                                        {date.toUTCString().substring(5, 16)}
                                    </div>
                                    <div
                                        className={`text-preset-4-bold transaction-amount ${
                                            transaction.amount > 0
                                                ? "transaction-positive-amount"
                                                : ""
                                        }`}
                                    >
                                        {new Intl.NumberFormat("us-US", {
                                            style: "currency",
                                            currency: "USD",
                                        }).format(transaction.amount)}
                                    </div>
                                    {data.length - 1 != i && (
                                        <p className="transaction-separation-line" />
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
            {totalPageCount != 1 && (
                <div className="transaction-pagination-shell">
                    <div>{Pagination(totalPageCount)}</div>
                </div>
            )}
        </div>
    );
}
