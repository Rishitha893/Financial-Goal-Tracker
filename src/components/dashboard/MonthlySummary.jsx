import { formatINR, formatPercent } from "@/lib/format";
import { percentChange } from "@/lib/financeStore";
import { cn } from "@/lib/utils";

export function MonthlySummary({ stats }) {
  const savedChange = percentChange(stats.current.saved, stats.previous.saved);
  const cells = [
    { label: "Income this month", value: formatINR(stats.current.income), tone: "text-emerald-400" },
    { label: "Expenses this month", value: formatINR(stats.current.expenses), tone: "text-rose-400" },
    { label: "Net saved", value: formatINR(stats.current.saved), tone: "text-teal-300" },
    { label: "Savings rate", value: formatPercent(stats.current.rate), tone: "text-violet-300" },
  ];

  return (
    <section className="glass p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold tracking-tight text-white">Monthly Summary</h2>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
          {stats.monthLabel}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cells.map((cell) => (
          <div key={cell.label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">{cell.label}</p>
            <p className={cn("mt-1.5 font-display text-base font-bold tabular", cell.tone)}>{cell.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-slate-500">
        Net savings{" "}
        <span className={cn("font-semibold", savedChange >= 0 ? "text-emerald-400" : "text-rose-400")}>
          {savedChange >= 0 ? "up" : "down"} {formatPercent(Math.abs(savedChange))}
        </span>{" "}
        compared with last month.
      </p>
    </section>
  );
}
