import {
  CheckCircle2,
  Clock3,
  ListTodo,
  Target,
} from "lucide-react";

function TaskStats({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const stats = [
    {
      label: "Total Tasks",
      value: totalTasks,
      description: "All your tasks",
      icon: ListTodo,
      iconClass: "blue",
    },
    {
      label: "Completed",
      value: completedTasks,
      description: "Successfully finished",
      icon: CheckCircle2,
      iconClass: "green",
    },
    {
      label: "Pending",
      value: pendingTasks,
      description: "Still to complete",
      icon: Clock3,
      iconClass: "orange",
    },
    {
      label: "Progress",
      value: `${completionRate}%`,
      description: "Overall completion",
      icon: Target,
      iconClass: "purple",
    },
  ];

  return (
    <section className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span className="stat-label">
                {stat.label}
              </span>

              <div
                className={`stat-icon ${stat.iconClass}`}
              >
                <Icon size={19} />
              </div>
            </div>

            <div className="stat-value">
              {stat.value}
            </div>

            <p className="stat-description">
              {stat.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}

export default TaskStats;