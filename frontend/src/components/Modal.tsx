import type { JSX } from "react";
import { createPortal } from "react-dom";

type Props = {
    title: string;
    isModalOpen: boolean;
    onClose: () => void;
    form?: JSX.Element;
    description?: string;
};

export function Modal({
    title,
    description,
    form,
    isModalOpen,
    onClose,
}: Props): JSX.Element {
    if (!isModalOpen) return <></>;

    return createPortal(
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
        >
            <div
                style={{
                    maxWidth: "100vw",
                    width: "560px",
                    padding: "32px",
                    borderRadius: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    backgroundColor: "var(--white)",
                }}
            >
                <div style={{ display: "flex", alignItems: "center" }}>
                    <h1
                        className="text-preset-1"
                        style={{
                            wordBreak: "break-word",
                        }}
                    >
                        {title}
                    </h1>
                    <img
                        src="./assets/images/icon-close-modal.svg"
                        alt=""
                        style={{
                            width: "32px",
                            height: "32px",
                            marginLeft: "auto",
                            cursor: "pointer",
                        }}
                        onClick={onClose}
                    />
                </div>
                {description && (
                    <p
                        className="text-preset-4"
                        style={{ color: "var(--grey-500)" }}
                    >
                        {description}
                    </p>
                )}
                {form}
            </div>
        </div>,
        document.body,
    );
}
