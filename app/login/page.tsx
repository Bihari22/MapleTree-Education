"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const router = useRouter();

  const submit = () => {
    if (email === "student@demo.com" && pass === "123456") {
      localStorage.setItem("demo-auth", "true");
      router.push("/dashboard");
    } else {
      alert("Use demo credentials: student@demo.com / 123456");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-800 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-slate-900 mb-1">
          Student Login
        </h2>
        <p className="text-slate-600 mb-6">
          Access your dashboard, courses and resources.
        </p>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-slate-600">Email</label>
            <input
              placeholder="student@demo.com"
              className="mt-1 w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-slate-600">Password</label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="••••••"
                className="mt-1 w-full border rounded-lg p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                onChange={(e) => setPass(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-indigo-600"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">
              Demo: student@demo.com
            </span>
            <button
              onClick={() =>
                alert("Password reset flow will be added in Phase 2.")
              }
              className="text-indigo-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            onClick={submit}
            className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition"
          >
            Login
          </button>

          <p className="text-xs text-slate-500 text-center">
            Demo password: 123456
          </p>
        </div>
      </motion.div>
    </div>
  );
}
