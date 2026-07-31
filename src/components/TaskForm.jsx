import { useState } from "react";
import { Plus } from "lucide-react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
    });

    setTitle("");
    setDescription("");
    setPriority("medium");
  };

  return (
    <section className="card task-form-card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Add New Task</h2>

          <p className="card-description">
            Create a task and organise your workload.
          </p>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label
            className="input-label"
            htmlFor="task-title"
          >
            Task title
          </label>

          <input
            id="task-title"
            className="input"
            type="text"
            placeholder="e.g. Complete React assignment"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
          />
        </div>

        <div className="input-group">
          <label
            className="input-label"
            htmlFor="task-description"
          >
            Description
          </label>

          <input
            id="task-description"
            className="input"
            type="text"
            placeholder="Add a short description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
          />
        </div>

        <div className="input-group">
          <label
            className="input-label"
            htmlFor="task-priority"
          >
            Priority
          </label>

          <select
            id="task-priority"
            className="select"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value)
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
          >
            <Plus size={17} />
            Add Task
          </button>
        </div>
      </form>
    </section>
  );
}

export default TaskForm;