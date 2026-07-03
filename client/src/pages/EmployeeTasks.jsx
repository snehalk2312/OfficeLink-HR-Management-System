import { useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "../layouts/DashboardLayout";
import useTasks from "../hooks/useTasks";

const statusStyles = {
  pending: "bg-slate-50 text-slate-600 border-slate-200",
  "in-progress": "bg-amber-50 text-amber-700 border-amber-100",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const EmployeeTasks = () => {
  const { tasks, loading, updateTaskStatus } = useTasks("employee");
  const [updatingId, setUpdatingId] = useState("");

  const handleStatusChange = async (taskId, status) => {
    try {
      setUpdatingId(taskId);
      await updateTaskStatus(taskId, { status });
      toast.success("Task status updated");
    } catch (error) {
      console.error("Status update failed:", error);
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.msg ||
          "Failed to update task status"
      );
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <DashboardLayout>
      <div className="p-10 max-w-7xl mx-auto space-y-8 bg-slate-50/30 min-h-screen">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              My Tasks
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              View your assigned tasks and update progress status.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center text-slate-500">
            Loading tasks...
          </div>
        ) : tasks?.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-10 text-center text-slate-500">
            No tasks assigned yet.
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Task
                  </th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Assigned By
                  </th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Due Date
                  </th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {tasks.map((task) => (
                  <tr key={task._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-800">
                          {task.title}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {task.description}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-700">
                          {task.assignedBy?.name || "-"}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {task.assignedBy?.email || ""}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-slate-600 font-medium tabular-nums">
                      {task.dueDate ? task.dueDate.slice(0, 10) : "-"}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                            statusStyles[task.status] ||
                            "bg-slate-50 text-slate-600 border-slate-200"
                          }`}
                        >
                          {task.status || "pending"}
                        </span>

                        <select
                          value={task.status || "pending"}
                          onChange={(e) =>
                            handleStatusChange(task._id, e.target.value)
                          }
                          disabled={updatingId === task._id}
                          className="h-9 px-3 border border-slate-200 rounded-lg text-sm bg-white cursor-pointer focus:border-indigo-500 outline-none disabled:opacity-60"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmployeeTasks;