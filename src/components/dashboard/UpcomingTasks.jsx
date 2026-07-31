import {
  CalendarDays,
  Clock,
  ArrowRight,
} from "lucide-react";

function UpcomingTasks({ tasks = [] }) {
  const upcoming = tasks
    .filter(
      (task) =>
        task.completed !== true &&
        task.completed !== 1
    )
    .slice(0, 4);

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3>Upcoming Tasks</h3>
          <p>Tasks that need your attention</p>
        </div>

        <button className="text-btn">
          View all
          <ArrowRight size={15} />
        </button>
      </div>

      <div className="upcoming-list">
        {upcoming.length === 0 ? (
          <div className="small-empty">
            No upcoming tasks.
          </div>
        ) : (
          upcoming.map((task) => (
            <div
              className="upcoming-item"
              key={task.id}
            >
              <div className="upcoming-icon">
                <CalendarDays size={17} />
              </div>

              <div className="upcoming-content">
                <strong>{task.title}</strong>

                <span>
                  <Clock size={13} />
                  {task.priority} priority
                </span>
              </div>

              <ArrowRight size={16} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UpcomingTasks;