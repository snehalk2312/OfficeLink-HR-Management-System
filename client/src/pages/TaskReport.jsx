// C:\Users\...\client\src\pages\TaskReport.jsx
import DashboardLayout from "../layouts/DashboardLayout";
import { useAllTasks } from "../hooks/useTasks";      // naya hook
import { useUsers } from "../hooks/useUsers";
import { useState, useMemo, useEffect } from "react";
import { useTitle } from "../hooks/useTitle";
import {
  Search,
  Filter,
  Calendar,
  User as UserIcon,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";

export default function TaskReport() {
  useTitle("Tasks");

  const { data: tasks = [], isLoading } = useAllTasks();
  const { data: users = [] } = useUsers();

  const filteredUsers = users?.filter((u) => u.role === "employee");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [employee, setEmployee] = useState("all");
  const [date, setDate] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const TASKS_PER_PAGE = 10;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const title = task.title?.toLowerCase() || "";
      const description = task.description?.toLowerCase() || "";
      const employeeName = task.assignedTo?.name?.toLowerCase() || "";
      const employeeEmail = task.assignedTo?.email?.toLowerCase() || "";

      const searchMatch =
        title.includes(search.toLowerCase()) ||
        description.includes(search.toLowerCase()) ||
        employeeName.includes(search.toLowerCase()) ||
        employeeEmail.includes(search.toLowerCase());

      const statusMatch = status === "all" || task.status === status;
      const employeeMatch =
        employee === "all" || task.assignedTo?._id === employee;

      const createdDate = task.createdAt ? new Date(task.createdAt).toDateString() : "";
      const dateMatch =
        date === "all" ||
        (task.createdAt &&
          new Date(task.createdAt).toDateString() ===
            new Date(date).toDateString());

      return searchMatch && statusMatch && employeeMatch && dateMatch;
    });
  }, [tasks, search, status, employee, date]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, status, employee, date]);

  const totalPages = Math.ceil(filteredTasks.length / TASKS_PER_PAGE);

  const paginatedTasks = useMemo(() => {
    const start = (currentPage - 1) * TASKS_PER_PAGE;
    return filteredTasks.slice(start, start + TASKS_PER_PAGE);
  }, [filteredTasks, currentPage]);

  const handleReset = () => {
    setSearch("");
    setStatus("all");
    setEmployee("all");
    setDate("all");
  };

  const getStatusStyle = (status) => {
    if (status === "completed")
      return "bg-emerald-50 text-emerald-700 border-emerald-100";
    if (status === "in-progress")
      return "bg-amber-50 text-amber-700 border-amber-100";
    if (status === "pending")
      return "bg-slate-50 text-slate-600 border-slate-200";
    return "bg-rose-50 text-rose-700 border-rose-100"; // failed / cancelled
  };

  return (
    <DashboardLayout>
      <div className="p-10 max-w-350 mx-auto space-y-8 bg-slate-50/30 min-h-screen">
        {/* HEADER */}
        <header className="flex items-end justify-between border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Task Report
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              View all assigned tasks and completion status.
            </p>
          </div>
          <div className="text-right text-xs font-bold text-slate-400 uppercase tracking-widest">
            {filteredTasks.length} Records Found
          </div>
        </header>

        {/* FILTERS */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 mb-2 text-slate-400">
            <Filter className="w-4 h-4" />
            <span className="text-[11px] font-black uppercase tracking-widest">
              Advanced Filters
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search title, description, employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pl-10 pr-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="relative">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm appearance-none bg-white cursor-pointer focus:border-indigo-500 outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="relative">
              <UserIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
              <select
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm appearance-none bg-white cursor-pointer focus:border-indigo-500 outline-none"
              >
                <option value="all">All Employees</option>
                {filteredUsers.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
              <input
                type="date"
                value={date === "all" ? "" : date}
                onChange={(e) => setDate(e.target.value || "all")}
                className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm bg-white cursor-pointer focus:border-indigo-500 outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleReset}
            className="mt-2 flex items-center justify-center gap-2 h-9 w-max px-3 border border-rose-200 bg-rose-50 text-rose-600 text-[11px] font-bold uppercase tracking-widest rounded-lg hover:bg-rose-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Employee
                </th>
                <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Task
                </th>
                <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Due Date
                </th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {isLoading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-12 text-center text-slate-400 font-medium italic"
                  >
                    Loading tasks...
                  </td>
                </tr>
              ) : paginatedTasks.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-20 text-center">
                    <FileText className="w-12 h-12 text-slate-100 mx-auto mb-3" />
                    <p className="text-slate-400 font-medium italic">
                      No tasks found matching your filters.
                    </p>
                  </td>
                </tr>
              ) : (
                paginatedTasks.map((task) => (
                  <tr key={task._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            task.assignedTo?.profilePic ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              task.assignedTo?.name || "User"
                            )}&background=f1f5f9&color=475569`
                          }
                          className="w-10 h-10 rounded-full object-cover border border-slate-100 shadow-sm"
                          alt="Avatar"
                        />
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800 tracking-tight">
                            {task.assignedTo?.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {task.assignedTo?.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-700">
                          {task.title}
                        </span>
                        <span className="text-[11px] text-slate-400 line-clamp-1">
                          {task.description}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-slate-600 font-medium tabular-nums">
                      {task.dueDate ? task.dueDate.slice(0, 10) : "-"}
                    </td>

                    <td className="px-6 py-5 text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStatusStyle(
                          task.status
                        )}`}
                      >
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="flex justify-between items-center px-6 py-4 bg-slate-50 border-t border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Page {currentPage} of {totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="p-2 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-colors shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="p-2 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-colors shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}