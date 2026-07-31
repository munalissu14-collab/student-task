import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Clock3,
  ListTodo,
  Menu,
  Settings,
  X,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="app">
      <div className="app-layout">
        {sidebarOpen && (
          <button
            type="button"
            className="sidebar-overlay"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`sidebar ${
            sidebarOpen ? "open" : ""
          }`}
        >
          <div className="sidebar-logo">
            <div className="logo-mark">ST</div>

            <span className="logo-text">
              Student Tasks
            </span>
          </div>

          <nav className="sidebar-nav">
            <button
              type="button"
              className="nav-item active"
              onClick={() => setSidebarOpen(false)}
            >
              <ListTodo size={18} />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              className="nav-item"
              onClick={() => setSidebarOpen(false)}
            >
              <ClipboardList size={18} />
              <span>All Tasks</span>
            </button>

            <button
              type="button"
              className="nav-item"
              onClick={() => setSidebarOpen(false)}
            >
              <CheckCircle2 size={18} />
              <span>Completed</span>
            </button>

            <button
              type="button"
              className="nav-item"
              onClick={() => setSidebarOpen(false)}
            >
              <Clock3 size={18} />
              <span>Pending</span>
            </button>
          </nav>

          <div className="sidebar-bottom">
            <button
              type="button"
              className="nav-item"
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>

            <div className="user-card">
              <div className="user-avatar">
                HM
              </div>

              <div className="user-info">
                <div className="user-name">
                  Student User
                </div>

                <div className="user-email">
                  student@example.com
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="main-content">
          <div className="mobile-header">
            <button
              type="button"
              className="mobile-menu-button"
              aria-label="Open navigation"
              onClick={() =>
                setSidebarOpen(true)
              }
            >
              <Menu size={20} />
            </button>

            <div className="mobile-brand">
              Student Tasks
            </div>

            <div style={{ width: 42 }} />
          </div>

          <div className="page-container">
            <Dashboard />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;