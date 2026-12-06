import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatINR, formatINRCompact } from "@/lib/format";
import { cn } from "@/lib/utils";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-[#0B1120]/95 px-3 py-2 shadow-2xl backdrop-blur">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="mt-1 flex items-center gap-2 text-xs text-slate-200">
          <span className="h-2 w-2 rounded-full" style={{ background: item.stroke }} />
          <span className="capitalize">{item.dataKey}</span>
          <span className="ml-auto pl-3 font-semibold tabular">{formatINR(item.value)}</span>
        </p>
      ))}
    </div>
  );
}

export function IncomeExpenseChart({ monthly, weekly }) {
  const [mode, setMode] = useState("monthly");
  const data = mode === "monthly" ? monthly : weekly;

  return (
    <section className="glass p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-white">Income vs Expenses</h2>
          <p className="mt-0.5 text-xs text-slate-400">Live cash-flow movement across your accounts</p>
        </div>
        <div className="flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
          {[
            { value: "monthly", label: "Monthly" },
            { value: "weekly", label: "Weekly" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setMode(option.value)}
              className={cn(
                "min-h-[32px] rounded-lg px-3 text-xs font-semibold transition-all",
                mode === option.value ? "bg-teal-400/15 text-teal-200 ring-1 ring-teal-400/30" : "text-slate-400 hover:text-slate-200",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-teal-400" /> Income
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500" /> Expenses
        </span>
      </div>

      <div className="mt-3 h-[240px] w-full sm:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 6, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#F43F5E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 8" stroke="rgba(148,163,184,0.14)" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#94A3B8", fontSize: 11 }} dy={8} />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={56}
              tick={{ fill: "#94A3B8", fontSize: 11 }}
              tickFormatter={(value) => formatINRCompact(value)}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "rgba(20,184,166,0.35)", strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#14B8A6"
              strokeWidth={2.5}
              fill="url(#incomeFill)"
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#F43F5E"
              strokeWidth={2.5}
              fill="url(#expenseFill)"
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
