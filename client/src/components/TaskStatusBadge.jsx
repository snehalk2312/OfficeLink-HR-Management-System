const colors = {
  pending: "bg-yellow-100 text-yellow-700",
  in_progress: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
};

const labels = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

const TaskStatusBadge = ({ status }) => {
  const safeStatus = status || "pending";

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[safeStatus] || colors.pending}`}
    >
      {labels[safeStatus] || "Pending"}
    </span>
  );
};

export default TaskStatusBadge;