import { useEffect, useRef } from "react";

function ConfirmDialog({ title, message, confirmLabel = "Confirm", busy, onConfirm, onCancel }) {
    const cancelRef = useRef(null);

    useEffect(() => { cancelRef.current?.focus(); }, []);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onCancel();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onCancel]);

    return (
        <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
            <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
                <h2 id="dialog-title">{title}</h2>
                <p className="muted">{message}</p>
                <div className="dialog-actions">
                    <button ref={cancelRef} className="btn btn-secondary" onClick={onCancel} disabled={busy}>
                        Cancel
                    </button>
                    <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
                        {busy ? "Deleting…" : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;
