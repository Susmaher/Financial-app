import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type JSX } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { AxiosError } from "axios";
import { Field } from "../FormComponents/Field";
import { CustomSelect } from "../FormComponents/CustomSelect";
import { ErrorMessage } from "../FormComponents/ErrorMessage";
import { useModal } from "../../hooks/useModal";
import { createBudget } from "../../api/budgets";
import type { createBudgetRequest } from "../../types/budgets";

const createBudgetShema = z.object({
    budgetCategory: z.string().min(1, "the category fiel is required"),
    maximum: z.number(),
    theme: z.string(),
});

type createTransactionValues = z.infer<typeof createBudgetShema>;

export function CreateBudget(): JSX.Element {
    const [error, setError] = useState<string | null>(null);
    const { closeModal } = useModal();
    const queryClient = useQueryClient();

    const {
        register,
        control,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<createTransactionValues>({
        resolver: zodResolver(createBudgetShema),
        defaultValues: {
            budgetCategory: "Entertainment",
            maximum: 0,
            theme: "Green",
        },
    });

    const CreateBudgetMutation = useMutation({
        mutationFn: createBudget,
        onSuccess: async () => {
            reset();
            alert("Success");
            queryClient.invalidateQueries({ queryKey: ["budgets"] });
        },
        onError: (err) => {
            if (
                err instanceof AxiosError &&
                (err.response?.status === 400 || err.response?.status === 401)
            ) {
                setError(err.response?.data);
                console.log(err.response?.data);
            } else {
                setError(
                    "An unexpected error occurred. Please try again later.",
                );
            }
        },
    });

    async function onSubmit(request: createBudgetRequest) {
        CreateBudgetMutation.mutate(request);
        closeModal();
    }

    return (
        <form
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            onSubmit={handleSubmit(onSubmit)}
        >
            <Controller
                name="budgetCategory"
                control={control}
                render={({ field }) => (
                    <CustomSelect
                        title="Category"
                        options={[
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
                        value={field.value}
                        onChange={field.onChange}
                        isInModal={true}
                    />
                )}
            />
            <Controller
                name="maximum"
                control={control}
                render={() => (
                    <Field
                        title="Maximum"
                        type="text"
                        {...register("maximum", { valueAsNumber: true })}
                    />
                )}
            />

            {errors.maximum?.message && (
                <ErrorMessage message={errors.maximum?.message} />
            )}
            <Controller
                name="theme"
                control={control}
                render={({ field }) => (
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
                        value={field.value}
                        onChange={field.onChange}
                        isInModal={true}
                        color={true}
                    />
                )}
            />
            {errors.theme?.message && (
                <ErrorMessage message={errors.theme?.message} />
            )}
            {error && <ErrorMessage message={error} />}
            <input
                type="submit"
                value="Add Budget"
                className="button-primary"
            />
        </form>
    );
}
