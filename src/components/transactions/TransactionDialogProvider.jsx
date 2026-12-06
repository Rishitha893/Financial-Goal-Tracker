import { createContext, useContext, useState } from "react";
import { TransactionFormDialog } from "@/components/transactions/TransactionFormDialog";

const TransactionDialogContext = createContext(null);

export function TransactionDialogProvider({ profileId, children }) {
  const [state, setState] = useState({ open: false, transaction: null });

  const open = (transaction = null) => setState({ open: true, transaction });
  const close = () => setState({ open: false, transaction: null });

  return (
    <TransactionDialogContext.Provider value={{ open }}>
      {children}
      <TransactionFormDialog
        profileId={profileId}
        open={state.open}
        transaction={state.transaction}
        onClose={close}
      />
    </TransactionDialogContext.Provider>
  );
}

export function useTransactionDialog() {
  const ctx = useContext(TransactionDialogContext);
  if (!ctx) throw new Error("useTransactionDialog must be used inside TransactionDialogProvider");
  return ctx;
}
