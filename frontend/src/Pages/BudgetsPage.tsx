import type { JSX } from "react";
import Title from "../components/Title";
import { useModal } from "../hooks/useModal";
import { BudgetOverview } from "../components/BudgetsComponents/BudgetOverview";

export default function BudgetsPage(): JSX.Element {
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
            <Title titleName="Budgets" />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h1 className="text-preset-1">Budgets</h1>
                <button
                    className="button-primary"
                    style={{
                        width: "fit-content",
                        padding: "12px",
                    }}
                    onClick={() => openModal("create-budget")}
                >
                    + New Budget
                </button>
            </div>
            <BudgetOverview />
        </main>
    );
}

/*            {/* <!-- Add budget data -->


  <!-- Add/Edit budget start --> }
            Add New Budget Choose a category to set a spending budget. These
            categories can help you monitor spending. Edit Budget As your
            budgets change, feel free to update your spending limits. Budget
            Category Entertainment Bills Groceries Dining Out Transportation
            Personal Care Education Lifestyle Shopping General Maximum Spend
            Theme Green Yellow Cyan Navy Red Purple Turquoise Brown Magenta Blue
            Navy Grey Army Green Pink Gold Orange Add Budget / Save Changes
            {/* <!-- Add/Edit budget end -->

  <!-- Delete budget start --> }
            {/* Delete '<!-- budget name -->' }
            Are you sure you want to delete this budget? This action cannot be
            reversed, and all the data inside it will be removed forever. Yes,
            Confirm Deletion No, Go Back
            {/* <!-- Delete budget end --> } */
