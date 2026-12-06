import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import { formatDate, formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

function TypeIcon({ type }) {
  const Icon = type === "income" ? ArrowDownLeft : ArrowUpRight;
  return (
    <span
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1",
        type === "income" ? "bg-emerald-500/10 text-emerald-400 ring-emerald-400/25" : "bg-rose-500/10 text-rose-400 ring-rose-400/25",
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}

function Amount({ transaction }) {
  const income = transaction.type === "income";
  return (
    <span className={cn("font-display text-sm font-bold tabular", income ? "text-emerald-400" : "text-rose-400")}>
      {income ? "+" : "−"}
      {formatINR(transaction.amount)}
    </span>
  );
}

export function TransactionTable({ transactions, onEdit, onDelete, emptyLabel = "No transactions yet." }) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-white/10 px-6 py-12 text-center">
        <p className="font-display text-sm font-semibold text-slate-200">{emptyLabel}</p>
        <p className="mt-1 text-xs text-slate-500">Add your first entry to see live calculations.</p>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border border-white/[0.07] md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/[0.03] text-[10px] uppercase tracking-[0.14em] text-slate-400">
              <th className="px-4 py-3 font-semibold">Transaction</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 text-right font-semibold">Amount</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-t border-white/[0.05] transition-colors hover:bg-white/[0.03]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <TypeIcon type={transaction.type} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-100">{transaction.description || transaction.category}</p>
                      <p className="text-[11px] capitalize text-slate-500">{transaction.type}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-300">
                    {transaction.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-400">{formatDate(transaction.date)}</td>
                <td className="px-4 py-3 text-right">
                  <Amount transaction={transaction} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(transaction)}
                      aria-label="Edit transaction"
                      className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-teal-400/10 hover:text-teal-300"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(transaction)}
                      aria-label="Delete transaction"
                      className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-2 md:hidden">
        {transactions.map((transaction) => (
          <li key={transaction.id} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
            <div className="flex items-center gap-3">
              <TypeIcon type={transaction.type} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-100">{transaction.description || transaction.category}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {transaction.category} · {formatDate(transaction.date)}
                </p>
              </div>
              <Amount transaction={transaction} />
            </div>
            <div className="mt-2 flex justify-end gap-1 border-t border-white/[0.05] pt-2">
              <button
                type="button"
                onClick={() => onEdit(transaction)}
                className="flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs text-slate-400 transition-colors hover:bg-teal-400/10 hover:text-teal-300"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(transaction)}
                className="flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
