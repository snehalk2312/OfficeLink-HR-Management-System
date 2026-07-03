import { useEffect, useMemo, useState } from "react";
import { X, User as UserIcon, FileText, CalendarDays, ClipboardList } from "lucide-react";

const TaskModal = ({ isOpen, onClose, onSubmit, employees = [] }) => {
  const [form, setForm] = useState({
    assignedTo: "",
    title: "",
    description: "",
    dueDate: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({
        assignedTo: "",
        title: "",
        description: "",
        dueDate: "",
      });
      setErrors({});
      setSubmitting(false);
    }
  }, [isOpen]);

  const isValid = useMemo(() => {
    return (
      form.assignedTo.trim() &&
      form.title.trim() &&
      form.description.trim() &&
      form.dueDate.trim()
    );
  }, [form]);

  const validate = () => {
    const newErrors = {};

    if (!form.assignedTo.trim()) {
      newErrors.assignedTo = "Please select an employee";
    }

    if (!form.title.trim()) {
      newErrors.title = "Task title is required";
    } else if (form.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required";
    } else if (form.description.trim().length < 5) {
      newErrors.description = "Description must be at least 5 characters";
    }

    if (!form.dueDate.trim()) {
      newErrors.dueDate = "Due date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSubmitting(true);
      await onSubmit({
        assignedTo: form.assignedTo,
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Assign Task</h2>
            <p className="text-sm text-slate-500">
              Select employee and assign a new task.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            type="button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Employee
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={form.assignedTo}
                onChange={(e) => handleChange("assignedTo", e.target.value)}
                className={`w-full h-11 pl-10 pr-3 border rounded-lg text-sm appearance-none bg-white outline-none transition-all ${
                  errors.assignedTo
                    ? "border-rose-400 focus:border-rose-500"
                    : "border-slate-200 focus:border-indigo-500"
                }`}
              >
                <option value="">Select Employee</option>
                {employees.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
            {errors.assignedTo && (
              <p className="mt-1 text-xs text-rose-600 font-medium">
                {errors.assignedTo}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Task Title
            </label>
            <div className="relative">
              <ClipboardList className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
                placeholder="Enter task title"
                className={`w-full h-11 pl-10 pr-3 border rounded-lg text-sm outline-none transition-all ${
                  errors.title
                    ? "border-rose-400 focus:border-rose-500"
                    : "border-slate-200 focus:border-indigo-500"
                }`}
              />
            </div>
            {errors.title && (
              <p className="mt-1 text-xs text-rose-600 font-medium">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Description
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Enter task description"
                className={`w-full pl-10 pr-3 py-3 border rounded-lg text-sm outline-none resize-none transition-all ${
                  errors.description
                    ? "border-rose-400 focus:border-rose-500"
                    : "border-slate-200 focus:border-indigo-500"
                }`}
              />
            </div>
            {errors.description && (
              <p className="mt-1 text-xs text-rose-600 font-medium">
                {errors.description}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Due Date
            </label>
            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => handleChange("dueDate", e.target.value)}
                className={`w-full h-11 pl-10 pr-3 border rounded-lg text-sm outline-none transition-all ${
                  errors.dueDate
                    ? "border-rose-400 focus:border-rose-500"
                    : "border-slate-200 focus:border-indigo-500"
                }`}
              />
            </div>
            {errors.dueDate && (
              <p className="mt-1 text-xs text-rose-600 font-medium">
                {errors.dueDate}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!isValid || submitting}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? "Assigning..." : "Assign Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;