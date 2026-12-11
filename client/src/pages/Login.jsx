
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Leaf, Mail, Lock, ArrowRight, CalendarDays } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await login(email, password);
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E1E8DE] bg-[#FCFDFB] py-3 pl-11 pr-4 text-sm text-[#294333] outline-none transition placeholder:text-[#A0AA9E] focus:border-[#426B4B] focus:ring-2 focus:ring-[#426B4B]/10";

  return (
    <div className="flex min-h-screen bg-[#F7F6EF]">

      {/* Left branding panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[#214D3B] p-12 text-white lg:flex">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#426B4B]/40 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <Leaf size={23} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            EventFlow
          </span>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-[#E6EEDF]">
            <CalendarDays size={15} />
            Your events, beautifully organized
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Every great event starts with a great plan.
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-[#D1DFD2]">
            Manage events, customize registrations, and bring your
            community together — all from one workspace.
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#C0D1C2]">
          © 2026 EventFlow. All rights reserved.
        </p>
      </div>

      {/* Login form */}
      <div className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">

          <div className="mb-10 text-center lg:hidden">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#214D3B] text-white">
              <Leaf size={24} />
            </div>
            <h1 className="mt-3 text-2xl font-bold text-[#214D3B]">
              EventFlow
            </h1>
          </div>

          <div className="mb-8">
            <div className="mb-3 inline-flex items-center rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-semibold text-[#426B4B]">
              Organizer workspace
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#214D3B]">
              Welcome back
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#879587]">
              Sign in to manage your events and participants.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#294333]">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#879587]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#294333]">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#879587]"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className={inputClass}
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#214D3B] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2E] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Sign in to your account"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#E1E8DE]" />
            <span className="text-xs text-[#A0AA9E]">NEW TO EVENTFLOW?</span>
            <div className="h-px flex-1 bg-[#E1E8DE]" />
          </div>

          <p className="text-center text-sm text-[#718071]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-[#426B4B] hover:text-[#214D3B]"
            >
              Create an account
            </Link>
          </p>

          <p className="mt-10 text-center text-xs text-[#A0AA9E]">
            Secure access to your organizer workspace.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
