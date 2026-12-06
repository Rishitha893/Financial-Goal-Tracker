import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, addTransaction, updateTransaction } from "@/lib/financeStore";
import { cn } from "@/lib/utils";

const EMPTY = { type: "expense", amount: "", category: "", date: format(new Date(), "yyyy-MM-dd"), description: "" };

function TransactionForm({ profileId, transaction, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const categories = form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  useEffect(() => {
    if (!transaction) {
      setForm({ ...EMPTY, date: format(new Date(), "yyyy-MM-dd") });
      setError("");
      return;
    }
    setForm({
      type: transaction.type,
      amount: String(transaction.amount),
      category: transaction.category,
      date: transaction.date,
      description: transaction.description || "",
    });
    setError("");
  }, [transaction]);

  function update(patch) {
    setForm((prev) => ({ ...prev, ...patch }));
  }

  function changeType(type) {
    setForm((prev) => ({ ...prev, type, category: "" }));
  }

  function submit(event) {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!amount || amount <= 0) {
      setError("Enter an amount greater than ₹0.");
      return;
    }
    if (!form.category) {
      setError("Please choose a category.");
      return;
    }
    if (!form.date) {
      setError("Please pick a date.");
      return;
    }
    const payload = { ...form, amount, description: form.description || form.category };
    if (transaction) {
      updateTransaction(profileId, transaction.id, payload);
      toast.success("Transaction updated");
    } else {
      addTransaction(profileId, payload);
      toast.success(form.type === "income" ? "Income added" : "Expense added");
    }
    onClose();
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight text-white">
          {transaction ? "Edit transaction" : "Add transaction"}
        </h2>
        <p className="mt-1 text-xs text-slate-400">Amounts are recorded in Indian Rupees (₹).</p>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-1">
        {[
          { value: "income", label: "Income" },
          { value: "expense", label: "Expense" },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => changeType(option.value)}
            className={cn(
              "min-h-[44px] rounded-lg text-sm font-semibold transition-all",
              form.type === option.value
                ? option.value === "income"
                  ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
                  : "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40"
                : "text-slate-400 hover:text-slate-200",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="tx-amount" className="text-slate-300">
          Amount
        </Label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-display text-lg text-teal-300">₹</span>
          <Input
            id="tx-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="1"
            placeholder="0"
            value={form.amount}
            onChange={(event) => update({ amount: event.target.value })}
            className="h-12 border-white/10 bg-white/[0.04] pl-9 text-lg tabular text-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-slate-300">Category</Label>
          <Select value={form.category} onValueChange={(value) => update({ category: value })}>
            <SelectTrigger className="h-12 border-white/10 bg-white/[0.04] text-slate-100">
              <SelectValue placeholder="Choose category" />
            </SelectTrigger>
            <SelectContent className="border-white/10 bg-[#111A2B] text-slate-100">
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="tx-date" className="text-slate-300">
            Date
          </Label>
          <Input
            id="tx-date"
            type="date"
            value={form.date}
            onChange={(event) => update({ date: event.target.value })}
            className="h-12 border-white/10 bg-white/[0.04] text-slate-100"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tx-description" className="text-slate-300">
          Description
        </Label>
        <Input
          id="tx-description"
          placeholder="e.g. Monthly salary, grocery run"
          value={form.description}
          onChange={(event) => update({ description: event.target.value })}
          className="h-12 border-white/10 bg-white/[0.04] text-slate-100 placeholder:text-slate-500"
        />
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {error}
        </p>
      ) : null}

      <div className="flex gap-3 pt-1">
        <Button type="button" variant="ghost" onClick={onClose} className="h-11 flex-1 text-slate-300 hover:bg-white/5">
          Cancel
        </Button>
        <Button
          type="submit"
          className="teal-glow h-11 flex-1 bg-gradient-to-r from-teal-400 to-teal-500 font-semibold text-slate-950 hover:from-teal-300 hover:to-teal-400"
        >
          {transaction ? "Save changes" : "Add transaction"}
        </Button>
      </div>
    </form>
  );
}

export function TransactionFormDialog({ profileId, open, transaction, onClose }) {
  const isMobile = useIsMobile();
  const title = transaction ? "Edit transaction" : "Add transaction";

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={(next) => !next && onClose()}>
        <DrawerContent className="max-h-[92vh] border-white/10 bg-[#0E1626]">
          <DrawerHeader className="pb-0">
            <DrawerTitle className="sr-only">{title}</DrawerTitle>
          </DrawerHeader>
          <div className="overflow-y-auto px-5 pb-8 pt-2">
            <TransactionForm profileId={profileId} transaction={transaction} onClose={onClose} />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="border-white/10 bg-[#0E1626]/95 text-slate-100 backdrop-blur-xl sm:max-w-md">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <TransactionForm profileId={profileId} transaction={transaction} onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}
