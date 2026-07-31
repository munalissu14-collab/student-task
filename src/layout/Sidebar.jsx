import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  CalendarDays,
  BarChart3,
  Users,
  Bell,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronDown,
  Plus,
} from "lucide-react";

function Sidebar({ activePage, setActivePage, collapsed, setCollapsed }) {
  const menuItems = [
    {
      section: "WORKSPACE",
      items: [
        {
          id: "dashboard",
          label: "Dashboard",
          icon: LayoutDashboard,
        },
        {
          id: "tasks",
          label: "My Tasks",
          icon: CheckSquare,
          badge: 8,
        },
        {
          id: "projects",
          label: "Projects",
          icon: FolderKanban,
        },
        {
          id: "calendar",
          label: "Calendar",
          icon: CalendarDays,
        },
        {
          id: "analytics",
          label: "Analytics",
          icon: BarChart3,
        },
      ],
    },
    {
      section: "MANAGEMENT",
      items: [
        {
          id: "team",
          label: "Team",
          icon: Users,
        },
        {
          id: "notifications",
          label: "Notifications",
          icon: Bell,
          badge: 3,
        },
      ],
    },
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && (
          <div className="brand">
            <div className="brand-logo">
              ST
            </div>

            <div>
              <h2>Student</h2>
              <span>Task Manager</span>
            </div>
          </div>
        )}

        {collapsed && (
          <div className="brand-logo">
            ST
          </div>
        )}

        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          title="Toggle sidebar"
        >
          <ChevronLeft
            size={18}
            className={collapsed ? "rotate" : ""}
          />
        </button>
      </div>

      {!collapsed && (
        <button className="sidebar-create">
          <Plus size={18} />
          <span>New Task</span>
        </button>
      )}

      <nav className="sidebar-nav">
        {menuItems.map((section) => (
          <div className="nav-section" key={section.section}>
            {!collapsed && (
              <div className="nav-section-title">
                {section.section}
              </div>
            )}

            {section.items.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={`nav-item ${
                    activePage === item.id
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActivePage(item.id)
                  }
                  title={collapsed ? item.label : ""}
                >
                  <Icon size={19} />

                  {!collapsed && (
                    <>
                      <span>{item.label}</span>

                      {item.badge && (
                        <span className="nav-badge">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}

        <div className="nav-section bottom-section">
          {!collapsed && (
            <div className="nav-section-title">
              SYSTEM
            </div>
          )}

          <button
            className="nav-item"
            onClick={() => setActivePage("settings")}
          >
            <Settings size={19} />

            {!collapsed && (
              <span>Settings</span>
            )}
          </button>

          <button
            className="nav-item"
            onClick={() => setActivePage("help")}
          >
            <HelpCircle size={19} />

            {!collapsed && (
              <span>Help & Support</span>
            )}
          </button>
        </div>
      </nav>

      {!collapsed && (
        <div className="sidebar-profile">
          <div className="profile-avatar">
            HM
          </div>

          <div className="profile-info">
            <strong>Student User</strong>
            <span>Computer Engineering</span>
          </div>

          <ChevronDown size={16} />
        </div>
      )}
    </aside>
  );
}

export default Sidebar;