import { Plus } from "lucide-react";

function Header({ onAddTask }) {
  return (
    <header className="page-header">
      <div>
        <h1 className="page-title">Dashboard</h1>

        <p className="page-subtitle">
          Manage your tasks, track your progress, and stay
          organised.
        </p>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onAddTask}
        >
          <Plus size={17} />
          Add Task
        </button>
      </div>
    </header>
  );
}

export default Header;