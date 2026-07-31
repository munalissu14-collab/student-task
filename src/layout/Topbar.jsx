import {
  Search,
  Bell,
  Plus,
  Menu,
  Command,
} from "lucide-react";

function Topbar({
  onCreateTask,
  onToggleSidebar,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu"
          onClick={onToggleSidebar}
        >
          <Menu size={21} />
        </button>

        <div className="breadcrumb">
          <span>Workspace</span>
          <span>/</span>
          <strong>My Tasks</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="global-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search tasks..."
          />

          <div className="search-shortcut">
            <Command size={12} />
            K
          </div>
        </div>

        <button className="icon-btn">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <button
          className="top-create-btn"
          onClick={onCreateTask}
        >
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;