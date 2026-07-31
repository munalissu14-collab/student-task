import {
  CheckCircle2,
  X,
} from "lucide-react";

function Toast({
  message,
  type = "success",
  onClose,
}) {
  if (!message) {
    return null;
  }

  return (
    <div className={`toast ${type}`}>
      <CheckCircle2 size={19} />

      <span>{message}</span>

      <button onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
}

export default Toast;