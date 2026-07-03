import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../hooks/useAuth";
import toast from "react-hot-toast";
import {
  Mail,
  Lock,
  ShieldCheck,
  ArrowRight,
  KeyRound,
  Send,
  Sparkles,
  BriefcaseBusiness,
  Users,
  BarChart3,
} from "lucide-react";
import { useTitle } from "../hooks/useTitle";
import { forgotPassword } from "../api/authApi";

export default function Login() {
  useTitle("Login");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [forgotEmail, setForgotEmail] = useState("");
  const [showForgotBox, setShowForgotBox] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(
        user.role === "admin"
          ? "/admin"
          : user.role === "manager"
          ? "/manager"
          : "/employee"
      );
    }
  }, [user, navigate]);

  const mutation = useLogin(
    (data) => {
      login(data);
      toast.success("Logged in successfully");
    },
    (err) => {
      setServerError(err.response?.data?.msg || "Authentication failed");
    }
  );

  const validate = () => {
    const newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setServerError("");
    mutation.mutate(form);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      return toast.error("Please enter your email");
    }

    if (!/\S+@\S+\.\S+/.test(forgotEmail)) {
      return toast.error("Please enter a valid email");
    }

    try {
      setForgotLoading(true);
      const res = await forgotPassword(forgotEmail);
      toast.success(res?.message || "Temporary password sent to your email");
      setForgotEmail("");
      setShowForgotBox(false);
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.msg ||
          "Failed to send temporary password"
      );
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-slate-100">
      <div className="grid h-full w-full lg:grid-cols-[1.08fr_0.92fr]">
        {/* LEFT SIDE */}
        <div className="relative hidden lg:flex overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
          <div className="absolute inset-0">
            <div className="absolute -top-20 -left-16 w-72 h-72 bg-indigo-500/20 blur-3xl rounded-full" />
            <div className="absolute top-1/4 right-0 w-72 h-72 bg-cyan-400/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-fuchsia-500/10 blur-3xl rounded-full" />
            <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:42px_42px]" />
          </div>

          <div className="relative z-10 flex h-full w-full flex-col justify-between px-10 py-8 xl:px-12">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 shadow-lg">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-white text-xl font-bold tracking-tight">
                  OfficeLink
                </h1>
                <p className="text-slate-300 text-sm">
                  Smart workforce and operations hub
                </p>
              </div>
            </div>

            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/10 text-indigo-100 text-xs font-semibold backdrop-blur-md mb-5">
                <Sparkles className="w-3.5 h-3.5" />
                Human Resource Management System
              </div>

              <h2 className="text-4xl xl:text-5xl font-black tracking-tight leading-[1.05] text-white max-w-lg">
                Manage people, work, and progress in one place.
              </h2>

              <p className="mt-5 text-slate-300 text-base leading-7 max-w-xl">
                OfficeLink helps teams manage employees, tasks, attendance, and
                day-to-day workflows with clarity and speed.
              </p>

              <p className="mt-3 text-slate-400 text-sm leading-6 max-w-lg">
                A clean workspace for better collaboration, faster updates, and
                smoother office operations.
              </p>

              <div className="grid grid-cols-3 gap-3 mt-8">
                <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-4 shadow-2xl">
                  <BriefcaseBusiness className="w-5 h-5 text-indigo-200 mb-2" />
                  <h3 className="text-white font-semibold text-sm">Tasks</h3>
                  <p className="text-slate-300 text-xs mt-1 leading-5">
                    Assign and track work easily.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-4 shadow-2xl">
                  <Users className="w-5 h-5 text-cyan-200 mb-2" />
                  <h3 className="text-white font-semibold text-sm">People</h3>
                  <p className="text-slate-300 text-xs mt-1 leading-5">
                    Organize employee data better.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-4 shadow-2xl">
                  <BarChart3 className="w-5 h-5 text-fuchsia-200 mb-2" />
                  <h3 className="text-white font-semibold text-sm">Reports</h3>
                  <p className="text-slate-300 text-xs mt-1 leading-5">
                    Stay updated with live insights.
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Illustration */}
            <div className="relative">
              <div className="relative mx-auto w-full max-w-2xl h-[220px]">
                <div className="absolute left-10 top-7 w-40 h-24 rounded-[26px] bg-white/10 border border-white/10 backdrop-blur-xl rotate-[-8deg]" />
                <div className="absolute right-10 top-0 w-44 h-28 rounded-[26px] bg-gradient-to-br from-cyan-400/20 to-indigo-400/10 border border-white/10 backdrop-blur-xl rotate-[8deg]" />

                <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[380px] h-[180px] rounded-[28px] bg-white/10 border border-white/10 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.35)] overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-11 border-b border-white/10 bg-white/5 flex items-center gap-2 px-4">
                    <span className="w-3 h-3 rounded-full bg-rose-300/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-300/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-300/80" />
                  </div>

                  <div className="absolute inset-x-0 top-14 px-4 flex items-start justify-between">
                    <div>
                      <div className="w-24 h-3 rounded-full bg-white/70" />
                      <div className="w-16 h-2 rounded-full bg-white/25 mt-3" />
                    </div>
                    <div className="w-16 h-8 rounded-2xl bg-indigo-400/30 border border-indigo-200/20" />
                  </div>

                  <div className="absolute left-4 right-4 top-24 grid grid-cols-3 gap-3">
                    <div className="h-16 rounded-2xl bg-white/10 border border-white/10" />
                    <div className="h-16 rounded-2xl bg-cyan-300/10 border border-cyan-200/10" />
                    <div className="h-16 rounded-2xl bg-fuchsia-300/10 border border-fuchsia-200/10" />
                  </div>

                  <div className="absolute left-4 bottom-4 w-36 h-12 rounded-2xl bg-white/10 border border-white/10" />
                  <div className="absolute right-4 bottom-4 w-24 h-12 rounded-2xl bg-indigo-300/20 border border-indigo-200/10" />
                </div>

                <div className="absolute left-8 bottom-4 w-14 h-14 rounded-full bg-gradient-to-br from-cyan-300 to-indigo-400 shadow-xl border-4 border-white/20 flex items-center justify-center text-lg">
                  👩‍💼
                </div>

                <div className="absolute right-12 bottom-2 w-14 h-14 rounded-full bg-gradient-to-br from-fuchsia-400 to-rose-400 shadow-xl border-4 border-white/20 flex items-center justify-center text-lg">
                  👨‍💻
                </div>

                <div className="absolute left-28 bottom-16 w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 shadow-xl border-4 border-white/20 flex items-center justify-center text-base">
                  📋
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="relative flex h-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 lg:hidden">
            <div className="absolute top-0 inset-x-0 h-72 bg-gradient-to-br from-indigo-100 via-white to-cyan-100" />
            <div className="absolute top-10 -left-8 w-40 h-40 bg-indigo-200/50 rounded-full blur-3xl" />
            <div className="absolute top-16 right-0 w-40 h-40 bg-cyan-200/40 rounded-full blur-3xl" />
          </div>

          <div className="relative w-full max-w-[440px]">
            <div className="flex items-center gap-3 mb-8 justify-center lg:hidden">
              <div className="p-2 bg-indigo-600 rounded-lg shadow-indigo-100 shadow-lg">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">
                OfficeLink
              </span>
            </div>

            <div className="bg-white/90 backdrop-blur-xl border border-slate-200 rounded-[28px] shadow-[0_20px_60px_rgba(15,23,42,0.10)] p-7 sm:p-8">
              <div className="mb-7">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Sign In
                </h2>
                <p className="text-slate-500 text-sm mt-2">
                  Enter your corporate credentials below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-0.5">
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 h-12 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300"
                      placeholder="name@company.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-rose-500 text-[11px] font-bold mt-1 ml-1 tracking-tight">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center ml-0.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={() => setShowForgotBox((prev) => !prev)}
                      className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 h-12 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300"
                      placeholder="••••••••"
                    />
                  </div>

                  {errors.password && (
                    <p className="text-rose-500 text-[11px] font-bold mt-1 ml-1 tracking-tight">
                      {errors.password}
                    </p>
                  )}
                </div>

                {showForgotBox && (
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 space-y-3">
                    <div className="flex items-start gap-2">
                      <KeyRound className="w-4 h-4 text-indigo-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          Forgot Password
                        </p>
                        <p className="text-xs text-slate-500 mt-1 leading-5">
                          Enter your registered email. A temporary password will
                          be sent to your mail.
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className="w-full pl-11 pr-4 h-11 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300"
                        placeholder="Enter registered email"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      disabled={forgotLoading}
                      className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {forgotLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Temporary Password
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                )}

                {serverError && (
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-xs font-bold text-center">
                    {serverError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={mutation.isLoading}
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 group"
                >
                  {mutation.isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Log In to Dashboard
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}