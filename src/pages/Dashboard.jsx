import { useEffect, useState } from "react";
import {
  Plus,
  RefreshCw,
} from "lucide-react";

import StatsCards from "../components/dashboard/StatsCards";
import TaskTable from "../components/dashboard/TaskTable";
import UpcomingTasks from "../components/dashboard/UpcomingTasks";
import ProgressCard from "../components/dashboard/ProgressCard";

import Modal from "../components/ui/Modal";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskApi";

function Dashboard({ onToast }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] =
    useState(true);

  const [modalOpen, setModalOpen] =
    useState(false);

  const [editingTask, setEditingTask] =
    useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
  });

  async function loadTasks() {
    try {
      setLoading(true);

      const data = await getTasks();

      setTasks(data);
    } catch (error) {
      onToast(
        error.message ||
          "Failed to load tasks",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function openCreateModal() {
    setEditingTask(null);

    setForm({
      title: "",
      description: "",
      priority: "medium",
    });

    setModalOpen(true);
  }

  function openEditModal(task) {
    setEditingTask(task);

    setForm({
      title: task.title || "",
      description:
        task.description || "",
      priority:
        task.priority || "medium",
    });

    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingTask(null);
  }

  function handleChange(event) {
    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      onToast(
        "Task title is required",
        "error"
      );

      return;
    }

    try {
      if (editingTask) {
        const updated =
          await updateTask(
            editingTask.id,
            form
          );

        setTasks((previous) =>
          previous.map((task) =>
            task.id === editingTask.id
              ? updated
              : task
          )
        );

        onToast(
          "Task updated successfully"
        );
      } else {
        const created =
          await createTask(form);

        setTasks((previous) => [
          created,
          ...previous,
        ]);

        onToast(
          "Task created successfully"
        );
      }

      closeModal();
    } catch (error) {
      onToast(
        error.message ||
          "Something went wrong",
        "error"
      );
    }
  }

  async function handleToggle(task) {
    const completed =
      task.completed === true ||
      task.completed === 1;

    try {
      const updated =
        await updateTask(task.id, {
          completed: !completed,
        });

      setTasks((previous) =>
        previous.map((item) =>
          item.id === task.id
            ? updated
            : item
        )
      );

      onToast(
        !completed
          ? "Task completed"
          : "Task marked as incomplete"
      );
    } catch (error) {
      onToast(
        error.message,
        "error"
      );
    }
  }

  async function handleDelete(id) {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this task?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTask(id);

      setTasks((previous) =>
        previous.filter(
          (task) => task.id !== id
        )
      );

      onToast(
        "Task deleted successfully"
      );
    } catch (error) {
      onToast(
        error.message,
        "error"
      );
    }
  }

  return (
    <main className="dashboard-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            WORKSPACE
          </span>

          <h1>My Tasks</h1>

          <p>
            Manage your academic tasks and
            stay productive.
          </p>
        </div>

        <div className="heading-actions">
          <button
            className="refresh-btn"
            onClick={loadTasks}
            disabled={loading}
          >
            <RefreshCw
              size={17}
              className={
                loading ? "spin" : ""
              }
            />
          </button>

          <button
            className="primary-btn"
            onClick={openCreateModal}
          >
            <Plus size={18} />
            Create Task
          </button>
        </div>
      </div>

      <StatsCards tasks={tasks} />

      <div className="dashboard-grid">
        <div className="main-panel panel">
          <div className="panel-header">
            <div>
              <h3>All Tasks</h3>
              <p>
                Your latest academic tasks
              </p>
            </div>

            <div className="task-count">
              {tasks.length} tasks
            </div>
          </div>

          {loading ? (
            <div className="loading-state">
              <RefreshCw
                size={24}
                className="spin"
              />
              <span>
                Loading tasks...
              </span>
            </div>
          ) : (
            <TaskTable
              tasks={tasks}
              onToggle={handleToggle}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          )}
        </div>

        <div className="side-panels">
          <ProgressCard tasks={tasks} />
          <UpcomingTasks tasks={tasks} />
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={
          editingTask
            ? "Edit Task"
            : "Create New Task"
        }
      >
        <form
          className="task-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label>Task title</label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Complete networking assignment"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add task details..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Priority</label>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="low">
                Low
              </option>

              <option value="medium">
                Medium
              </option>

              <option value="high">
                High
              </option>
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={closeModal}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-btn"
            >
              {editingTask
                ? "Save Changes"
                : "Create Task"}
            </button>
          </div>
        </form>
      </Modal>
    </main>
  );
}

export default Dashboard;