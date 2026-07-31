import { Target, Trophy } from "lucide-react";

function ProgressCard({ tasks = [] }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) =>
      task.completed === true ||
      task.completed === 1
  ).length;

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="progress-card">
      <div className="progress-card-header">
        <div className="progress-icon">
          <Target size={20} />
        </div>

        <span>Weekly Progress</span>
      </div>

      <div className="progress-number">
        {percentage}%
      </div>

      <p>
        {completed} of {total} tasks completed
      </p>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <div className="progress-footer">
        <span>
          <Trophy size={15} />
          Keep going!
        </span>

        <strong>{percentage}%</strong>
      </div>
    </div>
  );
}

export default ProgressCard;