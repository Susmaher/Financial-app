import { useEffect, useState, type JSX } from "react";
import { Field } from "../FormComponents/Field";
import { CustomSelect } from "../FormComponents/CustomSelect";
import "../../styles/transactionPage/inputFieldTop.css";
import useTransactionFilter from "../../context/TransactionCtx/useTransaction";

export function InputFieldTop(): JSX.Element {
    const category = useTransactionFilter((state) => state.category);
    const setCategory = useTransactionFilter((state) => state.setCategory);
    const sortBy = useTransactionFilter((state) => state.sortBy);
    const setSortBy = useTransactionFilter((state) => state.setSortBy);
    const setName = useTransactionFilter((state) => state.setName);
    const [search, setSearch] = useState<string>("");

    useEffect(() => {
        const id = setTimeout(() => {
            setName(search.trim());
        }, 500);
        return () => clearTimeout(id);
    }, [search, setName]);

    return (
        <div className="input-field-top-container">
            <div className="input-field-top-left">
                <span className="input-field-top-search">
                    <Field
                        type="text"
                        iconAfter="./assets/images/icon-search.svg"
                        placeholder="Search transaction"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </span>
            </div>

            <div className="input-field-top-right">
                <CustomSelect
                    title="Sort by"
                    options={[
                        "Latest",
                        "Oldest",
                        "A to Z",
                        "Z to A",
                        "Highest",
                        "Lowest",
                    ]}
                    value={sortBy}
                    onChange={setSortBy}
                />
                <CustomSelect
                    title="Category"
                    options={[
                        "All Transactions",
                        "Income",
                        "Entertainment",
                        "Bills",
                        "Groceries",
                        "Dining Out",
                        "Transportation",
                        "Personal Care",
                        "Education",
                        "Lifestyle",
                        "Shopping",
                        "General",
                    ]}
                    value={category}
                    onChange={setCategory}
                />
            </div>
        </div>
    );
}
