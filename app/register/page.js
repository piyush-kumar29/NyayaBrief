"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GATE_STORAGE_KEY } from "@/components/dashboard/CourtroomGateTransition";
import { extractFieldErrors, registerSchema } from "@/lib/validations";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Lawyer");
  const [courtBench, setCourtBench] = useState(
    "Tis Hazari Courts, Central Delhi"
  );
  const [fieldErrors, setFieldErrors] = useState(
    /** @type {Record<string, string | undefined>} */ ({})
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    const parsed = registerSchema.safeParse({
      name,
      email,
      password,
      role,
      courtBench,
    });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setLoading(false);
        return;
      }
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(GATE_STORAGE_KEY, "1");
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error during registration.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* LEFT 50%: Deep Judicial Teal */}
      <section className="lg:w-1/2 bg-[#06272B] text-[#F2B863] p-8 sm:p-14 lg:p-20 flex flex-col justify-between relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#E87A00]/20"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#F2B863] text-[#06272B] flex items-center justify-center font-mono text-xs font-semibold">
              N
            </span>
            <span className="font-light text-lg tracking-tight text-[#F2B863]">
              NyayaBrief
            </span>
          </Link>
          <Link
            href="/"
            className="font-mono text-xs text-[#F2B863]/70 hover:text-[#F2B863]"
          >
            ← Overview
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 my-16 lg:my-0 space-y-6"
        >
          <div className="w-12 h-12 rounded-full bg-[#E87A00]" />
          <h1 className="font-extralight text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#F2B863]">
            Your next brief starts here.
          </h1>
          <p className="text-base font-light text-[#F7D294]/75 max-w-md leading-relaxed">
            Configure your District Court role for Lawyer, Court Official, or
            Registry Admin permissions.
          </p>
        </motion.div>

        <div className="relative z-10 font-mono text-[11px] text-[#F2B863]/55 flex items-center justify-between pt-6 border-t border-[#F2B863]/15">
          <span>CHAMBER ONBOARDING</span>
          <span>EN • हिन्दी • HINGLISH</span>
        </div>
      </section>

      {/* RIGHT 50%: Warm Parchment Gold */}
      <section className="lg:w-1/2 bg-[#F2B863] text-[#06272B] p-8 sm:p-14 lg:p-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md mx-auto space-y-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00] font-medium">
              NEW ACCOUNT
            </span>
            <h2 className="font-light text-3xl sm:text-4xl tracking-tight text-[#06272B] mt-2">
              Register credentials
            </h2>
          </div>

          {error && (
            <div className="p-3 border border-[#9E2A2B]/40 bg-[#9E2A2B]/10 text-xs text-[#9E2A2B]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="reg-name"
                className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
              >
                Full Name &amp; Designation
              </label>
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adv. Meera Krishnan"
                className="w-full px-4 py-2.5 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] placeholder:text-[#06272B]/45 focus:outline-none focus:border-[#06272B]"
              />
              {fieldErrors.name && (
                <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="reg-role"
                  className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
                >
                  Role
                </label>
                <select
                  id="reg-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7D294] border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                >
                  <option value="Lawyer">Lawyer</option>
                  <option value="Court Official">Court Official</option>
                  <option value="Admin">Admin</option>
                </select>
                {fieldErrors.role && (
                  <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                    {fieldErrors.role}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="reg-bench"
                  className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
                >
                  District Bench
                </label>
                <input
                  id="reg-bench"
                  type="text"
                  value={courtBench}
                  onChange={(e) => setCourtBench(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                />
                {fieldErrors.courtBench && (
                  <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                    {fieldErrors.courtBench}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="meera@chambers.in"
                className="w-full px-4 py-2.5 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] placeholder:text-[#06272B]/45 focus:outline-none focus:border-[#06272B]"
              />
              {fieldErrors.email && (
                <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
              >
                Password (min. 6 characters)
              </label>
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] placeholder:text-[#06272B]/45 focus:outline-none focus:border-[#06272B]"
              />
              {fieldErrors.password && (
                <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E87A00] text-[#06272B] text-sm font-semibold hover:bg-[#d56f00] transition-colors disabled:opacity-60 cursor-pointer"
            >
              <span>
                {loading ? "Creating Account…" : "Create Account & Enter"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-[#06272B]/75 pt-2 editorial-border-t">
            Already registered?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#06272B] underline underline-offset-4 hover:opacity-70"
            >
              Sign in or use Demo Roles
            </Link>
          </p>
        </motion.div>
      </section>
    </div>
  );
}
