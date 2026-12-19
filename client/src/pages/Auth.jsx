import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Auth({ mode }) {
  const isSignup = mode === "signup";
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await api.post(
        isSignup ? "/auth/signup" : "/auth/login",
        form
      );

      saveSession(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-[#090611] px-4 py-12 text-white">

      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md rounded-3xl border border-purple-500/20 bg-[#171025] p-8 shadow-2xl shadow-purple-950/30 sm:p-10"
      >

        <div className="mb-7 text-center">
          <motion.img
            src="/images/festify-logo.png"
            alt="Festify Logo"
            className="mx-auto mb-4 h-20 w-20 object-contain"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          />

          <h1 className="text-3xl font-extrabold tracking-tight">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            {isSignup
              ? "Join Festify and discover exciting college events."
              : "Log in to continue your Festify journey."}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-5">

          {isSignup && (
            <div>
              <label className="mb-2 block text-sm font-semibold text-purple-300">
                Full Name
              </label>
              <input
                required
                className="w-full rounded-xl border border-purple-900/50 bg-[#090611] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                placeholder="Enter your full name"
                value={form.name}
                onChange={update("name")}
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-purple-300">
              Email Address
            </label>
            <input
              required
              type="email"
              className="w-full rounded-xl border border-purple-900/50 bg-[#090611] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              placeholder="Enter your email"
              value={form.email}
              onChange={update("email")}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-purple-300">
              Password
            </label>
            <input
              required
              type="password"
              minLength={6}
              className="w-full rounded-xl border border-purple-900/50 bg-[#090611] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={update("password")}
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-3.5 font-bold text-white shadow-lg shadow-purple-900/30 transition hover:from-violet-500 hover:to-purple-500 hover:shadow-purple-500/20"
          >
            {isSignup ? "Create Account" : "Log In"}
          </motion.button>

        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-purple-900/40" />
          <span className="text-xs text-zinc-500">OR</span>
          <div className="h-px flex-1 bg-purple-900/40" />
        </div>

        <p className="text-center text-sm text-zinc-400">
          {isSignup ? "Already have an account? " : "New to Festify? "}
          <Link
            to={isSignup ? "/login" : "/signup"}
            className="font-semibold text-purple-400 transition hover:text-purple-300"
          >
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </p>

      </motion.div>
    </div>
  );
}
