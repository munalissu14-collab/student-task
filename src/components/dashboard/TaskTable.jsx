import {
  CheckCircle2,
  Circle,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

function TaskTable({
  tasks = [],
  onToggle,
  onEdit,
  onDelete,
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <CheckCircle2 size={30} />
        </div>

        <h3>No tasks found</h3>

        <p>
          Create your first task to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="task-table-wrapper">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created</th>
            <th />
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => {
            const completed =
              task.completed === true ||
              task.completed === 1;

            return (
              <tr key={task.id}>
                <td>
                  <div className="task-name-cell">
                    <button
                      className="complete-btn"
                      onClick={() =>
                        onToggle(task)
                      }
                    >
                      {completed ? (
                        <CheckCircle2
                          size={20}
                        />
                      ) : (
                        <Circle size={20} />
                      )}
                    </button>

                    <div>
                      <strong
                        className={
                          completed
                            ? "task-completed"
                            : ""
                        }
                      >
                        {task.title}
                      </strong>

                      {task.description && (
                        <span>
                          {task.description}
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                <td>
                  <span
                    className={`priority ${task.priority}`}
                  >
                    {task.priority}
                  </span>
                </td>

                <td>
                  <span
                    className={`status ${
                      completed
                        ? "completed"
                        : "progress"
                    }`}
                  >
                    {completed
                      ? "Completed"
                      : "In Progress"}
                  </span>
                </td>

                <td>
                  <span className="date-text">
                    {task.createdAt ||
                      "Recently"}
                  </span>
                </td>

                <td>
                  <div className="task-actions">
                    <button
                      onClick={() =>
                        onEdit(task)
                      }
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() =>
                        onDelete(task.id)
                      }
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>

                    <button title="More">
                      <MoreHorizontal
                        size={17}
                      />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;