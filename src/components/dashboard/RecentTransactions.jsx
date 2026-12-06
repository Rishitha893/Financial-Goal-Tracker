import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TransactionTable } from "@/components/transactions/TransactionTable";

export function RecentTransactions({ transactions, onEdit, onDelete }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const filtered = search
    ? transactions.filter((tx) =>
        [tx.description, tx.category, tx.type].filter(Boolean).some((field) => String(field).toLowerCase().includes(search)),
      )
    : transactions;
  const visible = filtered.slice(0, 6);

  return (
    <section className="glass p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-white">Recent Transactions</h2>
          <p className="mt-0.5 text-xs text-slate-400">Your latest money movements</p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search transactions"
              aria-label="Search transactions"
              className="h-10 rounded-full border-white/10 bg-white/[0.04] pl-9 text-sm text-slate-100 placeholder:text-slate-500"
            />
          </div>
          <Link
            to="/transactions"
            className="flex min-h-[40px] shrink-0 items-center rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-400/20"
          >
            View all
          </Link>
        </div>
      </div>
      <div className="mt-4">
        <TransactionTable
          transactions={visible}
          onEdit={onEdit}
          onDelete={onDelete}
          emptyLabel={search ? "No transactions match your search." : "No transactions yet."}
        />
      </div>
    </section>
  );
}
