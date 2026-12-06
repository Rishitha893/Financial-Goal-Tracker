import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Calculator, PiggyBank, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { Sparkline } from "@/components/dashboard/Sparkline";
import { CalculationDialog } from "@/components/dashboard/CalculationDialog";
import { buildCalculations } from "@/lib/calculationBreakdown";
import { percentChange } from "@/lib/financeStore";
import { formatINR, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

function TrendBadge({ change, goodWhenUp, fallback }) {
  if (fallback) {
    return <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-2 py-1 text-[11px] font-medium text-violet-300">{fallback}</span>;
  }
  const up = change >= 0;
  const good = goodWhenUp ? up : !up;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-semibold tabular",
        good ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300" : "border-rose-400/25 bg-rose-500/10 text-rose-300",
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {formatPercent(Math.abs(change))}
    </span>
  );
}

function StatCard({ label, value, icon: Icon, accent, series, sparkId, change, goodWhenUp = true, fallback, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View calculation for ${label}`}
      className="glass glass-hover group relative block w-full overflow-hidden p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full blur-2xl"
        style={{ background: accent, opacity: 0.22 }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
          <p className="mt-2 font-display text-[26px] font-extrabold leading-none tabular text-white sm:text-[28px]">{formatINR(value)}</p>
        </div>
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1"
          style={{ background: `${accent}1f`, borderColor: accent, boxShadow: `inset 0 0 0 1px ${accent}55` }}
        >
          <Icon className="h-5 w-5" style={{ color: accent }} aria-hidden="true" />
        </span>
      </div>
      <div className="relative mt-4 flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <TrendBadge change={change} goodWhenUp={goodWhenUp} fallback={fallback} />
          <span className="text-[10px] text-slate-500">{fallback ? "of total income" : "vs last month"}</span>
        </div>
        <div className="w-24 shrink-0">
          <Sparkline values={series} color={accent} id={sparkId} />
        </div>
      </div>
      <span className="relative mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 transition-colors group-hover:text-teal-300">
        <Calculator className="h-3 w-3" aria-hidden="true" />
        View calculation
      </span>
    </button>
  );
}

export function StatCards({ summary, stats, monthly, transactions = [] }) {
  const [openKey, setOpenKey] = useState(null);
  let running = 0;
  const cumulative = monthly.map((month) => {
    running += month.savings;
    return running;
  });

  const cards = [
    {
      key: "income",
      label: "Total Income",
      value: summary.income,
      icon: TrendingUp,
      accent: "#10B981",
      series: monthly.map((m) => m.income),
      sparkId: "spark-income",
      change: percentChange(stats.current.income, stats.previous.income),
      goodWhenUp: true,
    },
    {
      key: "expenses",
      label: "Total Expenses",
      value: summary.expenses,
      icon: TrendingDown,
      accent: "#F43F5E",
      series: monthly.map((m) => m.expenses),
      sparkId: "spark-expense",
      change: percentChange(stats.current.expenses, stats.previous.expenses),
      goodWhenUp: false,
    },
    {
      key: "savings",
      label: "Total Savings",
      value: summary.savings,
      icon: PiggyBank,
      accent: "#14B8A6",
      series: monthly.map((m) => m.savings),
      sparkId: "spark-savings",
      change: percentChange(stats.current.saved, stats.previous.saved),
      goodWhenUp: true,
    },
    {
      key: "balance",
      label: "Available Balance",
      value: summary.balance,
      icon: Wallet,
      accent: "#8B5CF6",
      series: cumulative,
      sparkId: "spark-balance",
      change: 0,
      fallback: `${formatPercent(summary.savingsRate)} saved`,
    },
  ];

  const calculations = buildCalculations({ summary, stats, transactions });
  const activeCard = cards.find((card) => card.key === openKey);
  const activeCalculation = activeCard ? calculations[activeCard.key] : null;

  return (
    <section aria-label="Financial overview">
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {cards.map((card) => (
          <div key={card.key} className="min-w-[78%] snap-start sm:min-w-[46%] lg:min-w-0">
            <StatCard {...card} onOpen={() => setOpenKey(card.key)} />
          </div>
        ))}
      </div>
      <CalculationDialog
        calculation={activeCalculation}
        accent={activeCard?.accent}
        open={Boolean(activeCalculation)}
        onOpenChange={(next) => {
          if (!next) setOpenKey(null);
        }}
      />
    </section>
  );
}
