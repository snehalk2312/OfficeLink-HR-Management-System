import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Edit2,
  Info,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../layouts/DashboardLayout";
import {
  fetchHolidays,
  createHoliday,
  updateHoliday,
  deleteHoliday,
} from "../api/holidayApi";
import toast from "react-hot-toast";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekdaysShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatDate = (date) => {
  const d = new Date(date);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
};

export default function OfficeCalendar() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    id: null,
    title: "",
    date: "",
    description: "",
    type: "public",
  });

  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  const loadHolidays = async (year = currentYear) => {
    try {
      setLoading(true);
      const data = await fetchHolidays(year);
      setHolidays(data || []);
    } catch (error) {
      toast.error("Failed to load holidays");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHolidays(currentYear);
  }, [currentYear]);

  const holidayMap = useMemo(() => {
    const map = {};
    holidays.forEach((holiday) => {
      const key = formatDate(holiday.date);
      map[key] = holiday;
    });
    return map;
  }, [holidays]);

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  const getCalendarCells = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const cells = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(currentYear, currentMonth, day));
    }

    return cells;
  };

  const openDatePanel = (dateObj) => {
    const key = formatDate(dateObj);
    setSelectedDate(key);

    const existingHoliday = holidayMap[key];

    if (existingHoliday) {
      setForm({
        id: existingHoliday._id,
        title: existingHoliday.title || "",
        date: key,
        description: existingHoliday.description || "",
        type: existingHoliday.type || "public",
      });
      setShowForm(false);
    } else {
      setForm({
        id: null,
        title: "",
        date: key,
        description: "",
        type: "public",
      });
      setShowForm(false);
    }
  };

  const openAddForm = () => {
    if (!isAdmin) return;

    setForm({
      id: null,
      title: "",
      date: selectedDate || "",
      description: "",
      type: "public",
    });
    setShowForm(true);
  };

  const openEditForm = () => {
    if (!isAdmin || !selectedDate) return;

    const existingHoliday = holidayMap[selectedDate];
    if (!existingHoliday) return;

    setForm({
      id: existingHoliday._id,
      title: existingHoliday.title || "",
      date: formatDate(existingHoliday.date),
      description: existingHoliday.description || "",
      type: existingHoliday.type || "public",
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({
      id: null,
      title: "",
      date: "",
      description: "",
      type: "public",
    });
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.date) {
      return toast.error("Title and date are required");
    }

    try {
      setSaving(true);

      const payload = {
        title: form.title,
        date: form.date,
        description: form.description,
        type: form.type,
      };

      if (form.id) {
        await updateHoliday(form.id, payload);
        toast.success("Holiday updated successfully");
      } else {
        await createHoliday(payload);
        toast.success("Holiday added successfully");
      }

      await loadHolidays(currentYear);
      setSelectedDate(form.date);
      resetForm();
    } catch (error) {
      toast.error(
        error?.response?.data?.msg ||
          error?.response?.data?.message ||
          "Failed to save holiday"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!form.id) return;

    const confirmDelete = window.confirm("Delete this holiday?");
    if (!confirmDelete) return;

    try {
      setSaving(true);
      await deleteHoliday(form.id);
      toast.success("Holiday deleted successfully");
      await loadHolidays(currentYear);
      resetForm();
      setSelectedDate("");
    } catch (error) {
      toast.error(
        error?.response?.data?.msg ||
          error?.response?.data?.message ||
          "Failed to delete holiday"
      );
    } finally {
      setSaving(false);
    }
  };

  const cells = getCalendarCells();
  const selectedHoliday = selectedDate ? holidayMap[selectedDate] : null;

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/30">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Office Holiday Calendar
                </h2>
                <p className="text-xs text-slate-500">
                  View office holidays and weekly offs in one place
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] flex-wrap">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                Holiday
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                <span className="w-3 h-3 rounded-full bg-slate-400" />
                Week off
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goToPrevMonth}
                    className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={goToNextMonth}
                    className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <div className="ml-1">
                    <p className="text-base font-bold text-slate-900">
                      {monthNames[currentMonth]} {currentYear}
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={openAddForm}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition"
                  >
                    <Plus className="w-4 h-4" />
                    Add Holiday
                  </button>
                )}
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekdaysShort.map((day) => (
                  <div
                    key={day}
                    className="text-center text-[11px] font-bold uppercase tracking-wide text-slate-400 py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {cells.map((dateObj, index) => {
                  if (!dateObj) {
                    return (
                      <div key={`empty-${index}`} className="min-h-[92px]" />
                    );
                  }

                  const key = formatDate(dateObj);
                  const holiday = holidayMap[key];
                  const day = dateObj.getDay();
                  const isWeekend = day === 0 || day === 6;
                  const isToday = key === formatDate(today);
                  const isSelected = key === selectedDate;

                  let boxClass =
                    "min-h-[92px] rounded-2xl border p-2 text-left transition-all";
                  let colorClass =
                    "bg-white border-slate-200 hover:border-slate-300";
                  let numberClass = "text-slate-800";

                  if (isWeekend) {
                    colorClass =
                      "bg-slate-50 border-slate-200 hover:border-slate-300";
                    numberClass = "text-slate-500";
                  }

                  if (holiday) {
                    colorClass =
                      "bg-emerald-50 border-emerald-300 hover:border-emerald-400";
                    numberClass = "text-emerald-700";
                  }

                  if (isSelected) {
                    colorClass += " ring-2 ring-indigo-500";
                  } else if (isToday) {
                    colorClass += " ring-1 ring-indigo-300";
                  }

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => openDatePanel(dateObj)}
                      className={`${boxClass} ${colorClass}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold ${numberClass}`}>
                          {dateObj.getDate()}
                        </span>

                        {holiday && (
                          <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-600 text-white">
                            HOLIDAY
                          </span>
                        )}
                      </div>

                      {holiday ? (
                        <div className="text-left">
                          <p className="text-[11px] font-semibold text-emerald-800 leading-4">
                            {holiday.title}
                          </p>
                          {holiday.description ? (
                            <p className="text-[10px] text-emerald-700/80 mt-1 line-clamp-2">
                              {holiday.description}
                            </p>
                          ) : null}
                        </div>
                      ) : isWeekend ? (
                        <p className="text-[10px] text-slate-400 text-left font-medium">
                          Week off
                        </p>
                      ) : (
                        <p className="text-[10px] text-slate-300 text-left">
                          No holiday
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {loading && (
                <p className="mt-4 text-xs text-slate-400">
                  Loading holidays...
                </p>
              )}
            </div>

            <div className="w-full lg:w-[340px] border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Selected Date Details
                </h3>
              </div>

              {!selectedDate ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">
                  Select any date from the calendar to view holiday details.
                </div>
              ) : selectedHoliday ? (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                      Holiday Date
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedDate}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-4 bg-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Title
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedHoliday.title}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-4 bg-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Description
                    </p>
                    <p className="text-sm text-slate-600">
                      {selectedHoliday.description || "No description provided"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-4 bg-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Type
                    </p>
                    <p className="text-sm font-medium text-slate-700 capitalize">
                      {selectedHoliday.type || "public"}
                    </p>
                  </div>

                  {isAdmin && (
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={openEditForm}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setForm({
                            id: selectedHoliday._id,
                            title: selectedHoliday.title || "",
                            date: formatDate(selectedHoliday.date),
                            description: selectedHoliday.description || "",
                            type: selectedHoliday.type || "public",
                          });
                          handleDelete();
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Selected Date
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedDate}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-4 bg-white">
                    <p className="text-sm text-slate-600">
                      No holiday added for this date.
                    </p>
                  </div>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={openAddForm}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
                    >
                      <Plus className="w-4 h-4" />
                      Add Holiday for this Date
                    </button>
                  )}
                </div>
              )}

              {showForm && isAdmin && (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-4"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    {form.id ? "Edit Holiday" : "Add Holiday"}
                  </h4>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Holiday Title
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500"
                      placeholder="Enter holiday title"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500"
                    >
                      <option value="public">Public</option>
                      <option value="festival">Festival</option>
                      <option value="office">Office</option>
                      <option value="optional">Optional</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Description
                    </label>
                    <textarea
                      rows="3"
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-indigo-500 resize-none"
                      placeholder="Enter holiday description"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 h-11 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition disabled:opacity-60"
                    >
                      {saving ? "Saving..." : form.id ? "Update Holiday" : "Save Holiday"}
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="flex-1 h-11 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}