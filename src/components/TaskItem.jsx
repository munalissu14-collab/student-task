import { Search } from "lucide-react";

function TaskFilters({
  searchTerm,
  onSearchChange,
  filter,
  onFilterChange,
}) {
  return (
    <div className="filters">
      <div className="search-box">
        <Search
          className="search-icon"
          size={17}
        />

        <input
          className="input"
          type="search"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
        />
      </div>

      <div className="filter-actions">
        <button
          type="button"
          className={`filter-button ${
            filter === "all" ? "active" : ""
          }`}
          onClick={() => onFilterChange("all")}
        >
          All
        </button>

        <button
          type="button"
          className={`filter-button ${
            filter === "pending" ? "active" : ""
          }`}
          onClick={() => onFilterChange("pending")}
        >
          Pending
        </button>

        <button
          type="button"
          className={`filter-button ${
            filter === "completed" ? "active" : ""
          }`}
          onClick={() => onFilterChange("completed")}
        >
          Completed
        </button>
      </div>
    </div>
  );
}

export default TaskFilters;