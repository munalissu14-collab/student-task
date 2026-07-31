import { CheckCircle2, X } from "lucide-react";

function Toast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  return (
    <div className="toast-container">
      <div className="toast">
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
          }}
        >
          <CheckCircle2
            size={19}
            style={{
              color: "#16a34a",
              flexShrink: 0,
            }}
          />

          <div style={{ flex: 1 }}>
            <div className="toast-title">
              {toast.title}
            </div>

            <div className="toast-message">
              {toast.message}
            </div>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Toast;