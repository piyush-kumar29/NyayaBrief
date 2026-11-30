"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Gavel, ShieldCheck } from "lucide-react";
import { GATE_STORAGE_KEY } from "@/components/dashboard/CourtroomGateTransition";
import { extractFieldErrors, loginSchema } from "@/lib/validations";

const DEMO_ACCOUNTS = [
  {
    role: "Lawyer",
    email: "lawyer@court.in",
    password: "demo1234",
    icon: Briefcase,
  },
  {
    role: "Court Official",
    email: "official@court.in",
    password: "demo1234",
    icon: Gavel,
  },
  {
    role: "Admin",
    email: "admin@court.in",
    password: "demo1234",
    icon: ShieldCheck,
  },
];

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get("redirect") || "/dashboard";
  const redirectTarget =
    rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/dashboard";

  const [email, setEmail] = useState("lawyer@court.in");
  const [password, setPassword] = useState("demo1234");
  const [fieldErrors, setFieldErrors] = useState(
    /** @type {Record<string, string | undefined>} */ ({})
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const performLogin = async (targetEmail, targetPassword) => {
    setError("");
    setFieldErrors({});

    const parsed = loginSchema.safeParse({
      email: targetEmail,
      password: targetPassword,
    });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setLoading(false);
        return;
      }
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(GATE_STORAGE_KEY, "1");
      }
      router.push(redirectTarget);
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    void performLogin(email, password);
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
            Make room for what matters.
          </h1>
          <p className="text-base font-light text-[#F7D294]/75 max-w-md leading-relaxed">
            District Court chamber intelligence with verified citations,
            multilingual briefs, and 48-hour docket readiness.
          </p>
        </motion.div>

        <div className="relative z-10 font-mono text-[11px] text-[#F2B863]/55 flex items-center justify-between pt-6 border-t border-[#F2B863]/15">
          <span>HTTPONLY JWT · ROLE-GATED</span>
          <span>INDIAN DISTRICT JUDICIARY</span>
        </div>
      </section>

      {/* RIGHT 50%: Warm Parchment Gold */}
      <section className="lg:w-1/2 bg-[#F2B863] text-[#06272B] p-8 sm:p-14 lg:p-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md mx-auto space-y-7"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00] font-medium">
              CHAMBER SIGN IN
            </span>
            <h2 className="font-light text-3xl sm:text-4xl tracking-tight text-[#06272B] mt-2">
              Enter your workspace
            </h2>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70">
              <span>One-Click Demo Access</span>
              <span>pw: demo1234</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {DEMO_ACCOUNTS.map((demo) => {
                const Icon = demo.icon;
                return (
                  <button
                    key={demo.role}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setEmail(demo.email);
                      setPassword(demo.password);
                      void performLogin(demo.email, demo.password);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#06272B]/25 bg-[#F7D294]/60 hover:bg-[#06272B] hover:text-[#F2B863] text-xs font-medium text-[#06272B] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{demo.role}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="p-3 border border-[#9E2A2B]/40 bg-[#9E2A2B]/10 text-xs text-[#9E2A2B]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
              >
                Chamber Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] placeholder:text-[#06272B]/45 focus:outline-none focus:border-[#06272B]"
                placeholder="lawyer@court.in"
              />
              {fieldErrors.email && (
                <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 mb-1.5"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] placeholder:text-[#06272B]/45 focus:outline-none focus:border-[#06272B]"
                placeholder="••••••••"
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
              <span>{loading ? "Authenticating…" : "Sign In"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-[#06272B]/75 pt-2 editorial-border-t">
            Need a chamber account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#06272B] underline underline-offset-4 hover:opacity-70"
            >
              Register credentials
            </Link>
          </p>
        </motion.div>
      </section>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#06272B] flex items-center justify-center font-mono text-xs text-[#F2B863]">
          Loading Chamber Sign-In…
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
