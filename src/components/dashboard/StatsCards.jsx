import {
  CheckCircle2,
  Clock3,
  AlertCircle,
  ListTodo,
  TrendingUp,
} from "lucide-react";

function StatsCards({ tasks = [] }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) =>
      task.completed === true ||
      task.completed === 1
  ).length;

  const pending = total - completed;

  const highPriority = tasks.filter(
    (task) => task.priority === "high"
  ).length;

  const completionRate =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  const stats = [
    {
      label: "Total Tasks",
      value: total,
      icon: ListTodo,
      change: "All tasks",
      type: "blue",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      change: `${completionRate}% completion`,
      type: "green",
    },
    {
      label: "In Progress",
      value: pending,
      icon: Clock3,
      change: "Need attention",
      type: "orange",
    },
    {
      label: "High Priority",
      value: highPriority,
      icon: AlertCircle,
      change: "Important tasks",
      type: "red",
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            className="stat-card"
            key={stat.label}
          >
            <div className="stat-card-top">
              <div className={`stat-icon ${stat.type}`}>
                <Icon size={21} />
              </div>

              <TrendingUp size={16} />
            </div>

            <div className="stat-value">
              {stat.value}
            </div>

            <div className="stat-label">
              {stat.label}
            </div>

            <div className="stat-change">
              {stat.change}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;