import TaskStatusBadge from "./TaskStatusBadge";

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString();
};

const TaskTable = ({ tasks = [], showEmployee = true, onStatusChange }) => {
  if (!tasks.length) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
        No tasks found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            {showEmployee && <th className="p-3">Employee</th>}
            <th className="p-3">Title</th>
            <th className="p-3">Description</th>
            <th className="p-3">Due Date</th>
            <th className="p-3">Assigned Date</th>
            <th className="p-3">Status</th>
            {onStatusChange && <th className="p-3">Action</th>}
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} className="border-t">
              {showEmployee && (
                <td className="p-3">
                  <div className="font-medium">{task?.assignedTo?.name || "-"}</div>
                  <div className="text-xs text-gray-500">{task?.assignedTo?.email || ""}</div>
                </td>
              )}

              <td className="p-3 font-medium">{task.title}</td>
              <td className="p-3">{task.description || "-"}</td>
              <td className="p-3">{formatDate(task.dueDate)}</td>
              <td className="p-3">{formatDate(task.createdAt)}</td>
              <td className="p-3">
                <TaskStatusBadge status={task.status} />
              </td>

              {onStatusChange && (
                <td className="p-3">
                  <select
                    className="border rounded-md px-2 py-1"
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;