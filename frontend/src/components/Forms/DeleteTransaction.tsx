import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type JSX } from "react";
import { deleteTransaction } from "../../api/transaction";
import { AxiosError } from "axios";
import { useModal } from "../../hooks/useModal";
import { ErrorMessage } from "../FormComponents/ErrorMessage";

type Delete = {
    id: number;
};

export function DeleteTransaction(id: Delete): JSX.Element {
    const [error, setError] = useState<string | null>(null);
    const { closeModal, setModalMode } = useModal();
    const queryClient = useQueryClient();

    const DeleteTransactionMutation = useMutation({
        mutationFn: deleteTransaction,
        onSuccess: async () => {
            alert("The transaction is successfully deleted");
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

    async function onSubmit(id: number) {
        DeleteTransactionMutation.mutate(id);
        closeModal();
    }

    return (
        <>
            <button className="button-destroy" onClick={() => onSubmit(id.id)}>
                Yes, Confirm Deletion
            </button>
            {error && <ErrorMessage message={error} />}
            <p
                className="text-preset-4"
                style={{
                    color: "var(--grey-500)",
                    textAlign: "center",
                    cursor: "pointer",
                }}
                onClick={() => setModalMode("view")}
            >
                No, Go Back
            </p>
        </>
    );
}
