import { useEffect, useState } from "react";
import { Save, X } from "lucide-react";

function EditTaskModal({
  task,
  onClose,
  onSave,
}) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(
    task.description || ""
  );
  const [priority, setPriority] = useState(
    task.priority || "medium"
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onSave({
      ...task,
      title: title.trim(),
      description: description.trim(),
      priority,
    });
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            Edit Task
          </h2>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="input-group">
              <label
                className="input-label"
                htmlFor="edit-title"
              >
                Task title
              </label>

              <input
                id="edit-title"
                className="input"
                type="text"
                value={title}
                onChange={(event) =>
                  setTitle(event.target.value)
                }
                autoFocus
              />
            </div>

            <div className="input-group">
              <label
                className="input-label"
                htmlFor="edit-description"
              >
                Description
              </label>

              <textarea
                id="edit-description"
                className="textarea"
                value={description}
                onChange={(event) =>
                  setDescription(
                    event.target.value
                  )
                }
              />
            </div>

            <div className="input-group">
              <label
                className="input-label"
                htmlFor="edit-priority"
              >
                Priority
              </label>

              <select
                id="edit-priority"
                className="select"
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value)
                }
              >
                <option value="low">Low</option>
                <option value="medium">
                  Medium
                </option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;