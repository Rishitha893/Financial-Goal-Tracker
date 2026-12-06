import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

function StepAmount({ amount, sign }) {
  return (
    <span
      className={cn(
        "shrink-0 text-[13px] font-semibold tabular",
        sign === "−" ? "text-rose-300" : sign === "+" ? "text-emerald-300" : "text-slate-200",
      )}
    >
      {sign === "−" ? "−" : sign === "+" ? "+" : ""}
      {formatINR(amount)}
    </span>
  );
}

export function CalculationDialog({ calculation, accent = "#14B8A6", open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass w-[calc(100%-2rem)] max-w-md gap-0 overflow-hidden border-white/10 bg-transparent p-0 text-slate-100">
        {calculation ? (
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full blur-3xl"
              style={{ background: accent, opacity: 0.18 }}
            />
            <div className="relative px-5 pb-5 pt-6 sm:px-6">
              <div className="flex items-start gap-3 pr-7">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: `${accent}1f`, boxShadow: `inset 0 0 0 1px ${accent}55` }}
                >
                  <Calculator className="h-5 w-5" style={{ color: accent }} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <DialogTitle className="font-display text-lg font-bold tracking-tight text-white">{calculation.label}</DialogTitle>
                  <DialogDescription className="mt-1 text-xs text-slate-400">
                    How this figure is calculated from your transactions.
                  </DialogDescription>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Formula</p>
                <p className="mt-1 font-mono text-[13px] leading-relaxed text-teal-200">{calculation.formula}</p>
              </div>

              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Step by step</p>
              <ul className="mt-2 max-h-[46vh] space-y-1.5 overflow-y-auto pr-1">
                {calculation.steps.map((step, index) => (
                  <motion.li
                    key={`${step.label}-${index}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.04, duration: 0.25, ease: "easeOut" }}
                    className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[10px] font-semibold text-slate-400">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-slate-200">{step.label}</span>
                      {step.detail ? <span className="block text-[10px] text-slate-500">{step.detail}</span> : null}
                    </span>
                    <StepAmount amount={step.amount} sign={step.sign} />
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.28, ease: "easeOut" }}
                className="mt-4 flex items-end justify-between gap-3 rounded-xl px-3.5 py-3"
                style={{ background: `${accent}14`, boxShadow: `inset 0 0 0 1px ${accent}55` }}
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Final amount</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{calculation.resultLabel}</p>
                </div>
                <p className="font-display text-xl font-extrabold tabular text-white">{formatINR(calculation.result)}</p>
              </motion.div>

              {calculation.note ? <p className="mt-3 text-[11px] leading-relaxed text-slate-500">{calculation.note}</p> : null}
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
