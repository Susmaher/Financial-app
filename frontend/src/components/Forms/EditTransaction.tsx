import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type JSX } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { editTransaction } from "../../api/transaction";
import { AxiosError } from "axios";
import type {
    editTransactionRequest,
    getTransactionResponse,
} from "../../types/transactions";
import { Field } from "../FormComponents/Field";
import { CustomSelect } from "../FormComponents/CustomSelect";
import { ErrorMessage } from "../FormComponents/ErrorMessage";
import { useModal } from "../../hooks/useModal";

const editTransactionShema = z.object({
    name: z.string().min(1, "the email field is required"),
    transactionCategory: z.string().min(1, "the category fiel is required"),
    date: z.date(),
    amount: z.number(),
    recurring: z.boolean(),
});

type editTransactionValues = z.infer<typeof editTransactionShema>;

export function EditTransaction(
    transaction: getTransactionResponse,
): JSX.Element {
    const [error, setError] = useState<string | null>(null);
    const { closeModal, setModalMode } = useModal();
    const queryClient = useQueryClient();

    const {
        register,
        control,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<editTransactionValues>({
        resolver: zodResolver(editTransactionShema),
        defaultValues: {
            name: transaction.name,
            transactionCategory: transaction.transactionCategory,
            recurring: transaction.recurring,
            date: new Date(transaction.date),
            amount: transaction.amount,
        },
    });

    type FormData = z.infer<typeof editTransactionShema>;

    const EditTransactionMutation = useMutation({
        mutationFn: editTransaction,
        onSuccess: async () => {
            reset();
            alert("Success");
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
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

    async function onSubmit(data: FormData) {
        const id = transaction.id;
        const request: editTransactionRequest = {
            id,
            ...data,
        };
        EditTransactionMutation.mutate(request);
        closeModal();
    }

    return (
        <form
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            onSubmit={handleSubmit(onSubmit)}
            onClick={(e) => e.stopPropagation()}
        >
            <Field
                title="Name"
                type="text"
                placeholder="e.g. Netflix"
                {...register("name")}
            />
            {errors.name?.message && (
                <ErrorMessage message={errors.name?.message} />
            )}
            <Controller
                name="transactionCategory"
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
                name="date"
                control={control}
                render={({ field }) => (
                    <Field
                        title="Date"
                        type="datetime-local"
                        value={
                            field.value instanceof Date
                                ? field.value.toISOString().slice(0, 16)
                                : ""
                        }
                        onChange={(e) =>
                            field.onChange(new Date(e.target.value))
                        }
                    />
                )}
            />
            {errors.date?.message && (
                <ErrorMessage message={errors.date?.message} />
            )}
            <Controller
                name="amount"
                control={control}
                render={() => (
                    <Field
                        title="Amount"
                        type="text"
                        {...register("amount", { valueAsNumber: true })}
                    />
                )}
            />

            {errors.amount?.message && (
                <ErrorMessage message={errors.amount?.message} />
            )}
            <Field
                title="Recurring"
                type="checkbox"
                {...register("recurring")}
            />
            {error && <ErrorMessage message={error} />}
            <div style={{ display: "flex", gap: "30%" }}>
                <input
                    type="submit"
                    value="Save changes"
                    className="button-primary"
                />
                <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setModalMode("view")}
                >
                    Go back
                </button>
            </div>
        </form>
    );
}
