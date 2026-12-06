import { Link } from "@tanstack/react-router";
import { Target } from "lucide-react";
import { formatINR, formatPercent } from "@/lib/format";

export function SavingsRing({ rate, savedThisMonth, goal, monthLabel }) {
  const pct = Math.max(0, Math.min(100, rate));
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  const goalProgress = goal > 0 ? Math.max(0, Math.min(100, (savedThisMonth / goal) * 100)) : 0;
  const remaining = Math.max(0, goal - savedThisMonth);

  return (
    <section className="glass flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-white">Savings Progress</h2>
          <p className="mt-0.5 text-xs text-slate-400">Share of income kept this month</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/15 ring-1 ring-violet-400/30">
          <Target className="h-4 w-4 text-violet-300" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4 flex flex-1 flex-col items-center justify-center">
        <div className="relative h-[168px] w-[168px]">
          <svg viewBox="0 0 168 168" className="h-full w-full -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5EEAD4" />
                <stop offset="55%" stopColor="#14B8A6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <filter id="ringGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle cx="84" cy="84" r={radius} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="12" />
            <circle
              cx="84"
              cy="84"
              r={radius}
              fill="none"
              stroke="url(#ringGradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              filter="url(#ringGlow)"
              style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-[34px] font-extrabold leading-none tabular text-grad-teal">{formatPercent(rate, 0)}</span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Savings rate</span>
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-slate-400">
          <span className="font-semibold text-slate-200">{formatINR(savedThisMonth)}</span> saved in {monthLabel}
        </p>
      </div>

      <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold uppercase tracking-[0.12em] text-slate-400">Monthly goal</span>
          <span className="font-semibold tabular text-slate-200">{formatINR(goal)}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-400 to-violet-500 transition-[width] duration-700"
            style={{ width: `${goalProgress}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>{formatPercent(goalProgress, 0)} of goal</span>
          <span>{remaining > 0 ? `${formatINR(remaining)} to go` : "Goal reached 🎉"}</span>
        </div>
      </div>

      <Link to="/profile" className="mt-3 text-center text-[11px] font-medium text-teal-300 transition-colors hover:text-teal-200">
        Adjust savings goal
      </Link>
    </section>
  );
}
