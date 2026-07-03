import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import useTasks from "../hooks/useTasks";
import TaskModal from "../components/TaskModal";
import TaskTable from "../components/TaskTable";
import DashboardLayout from "../layouts/DashboardLayout";
import { useUsers } from "../hooks/useUsers";

const ManagerTasks = () => {
  const { tasks, loading, addTask } = useTasks("manager");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: users = [], isLoading: usersLoading } = useUsers();
  const employees = users?.filter((u) => u.role === "employee") || [];

  const normalizeDate = (value) => {
    if (!value) return "";
    const d = new Date(value);
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };

  const todayStr = normalizeDate(new Date());

  const todayTasks = useMemo(() => {
    return (tasks || []).filter((task) => {
      const taskDate =
        task.createdAt ||
        task.assignedDate ||
        task.date ||
        task.taskDate ||
        task.updatedAt;
      return normalizeDate(taskDate) === todayStr;
    });
  }, [tasks]);

  const handleAddTask = async (payload) => {
    try {
      await addTask(payload);
      toast.success("Task assigned successfully");
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
      toast.error(
        error?.response?.data?.message || "Failed to assign task"
      );
    }
  };

  return (
    <DashboardLayout>
      <div className="p-10 max-w-7xl mx-auto space-y-8 bg-slate-50/30 min-h-screen">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Manager Tasks
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              View and manage only today&apos;s assigned tasks.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow-sm hover:bg-indigo-700 transition-colors"
            disabled={usersLoading || employees.length === 0}
          >
            {usersLoading
              ? "Loading employees..."
              : employees.length === 0
              ? "No employees"
              : "Assign Task"}
          </button>
        </div>

        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddTask}
          employees={employees}
        />

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center text-slate-500">
            Loading tasks...
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <TaskTable tasks={todayTasks} showEmployee />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManagerTasks;

