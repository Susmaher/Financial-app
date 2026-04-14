import { useState, type JSX } from "react";
import Title from "../components/Title";
import { CustomSelect } from "../components/FormComponents/CustomSelect";

export default function OverviewPage(): JSX.Element {
    const [color, setColor] = useState<string>("Green");
    return (
        <>
            <Title titleName="Overview" />
            <p>
                Overview Transactions Budgets Pots Recurring Bills Minimize Menu
                Overview Current Balance
                {/* <!-- Add balance --> */}
                Income
                {/* <!-- Add income --> */}
                Expenses
                {/* <!-- Add expenses --> */}
                Pots See Details Total Saved
                {/* <!-- Add pots data --> */}
                Budgets See Details
                {/* <!-- Add budgets data --> */}
                Transactions View All
                {/* <!-- Add transactions data --> */}
                Recurring Bills See Details
                {/* <!-- Add recurring bills data --> */}
            </p>
            <CustomSelect
                title="Category"
                options={[
                    "Green",
                    "Yellow",
                    "Cyan",
                    "Navy",
                    "Red",
                    "Purple",
                    "Purple-light",
                    "Turquoise",
                    "Brown",
                    "Magenta",
                    "Blue",
                    "Navy-grey",
                    "Army-green",
                    "Gold",
                    "Orange",
                ]}
                value={color}
                onChange={setColor}
                color={true}
            />
        </>
    );
}
