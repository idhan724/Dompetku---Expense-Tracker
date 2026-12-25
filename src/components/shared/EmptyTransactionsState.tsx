import { ReceiptText } from "lucide-react";
import AddTransactionButton from "@/components/shared/AddTransactionButton";

function EmptyTransactionsState() {
  return (
    <div className="flex flex-col gap-3 justify-center items-center min-h-80 bg-card my-auto rounded-lg">
      <div className="mx-auto w-fit rounded-full bg-muted p-2.25">
        <ReceiptText size={30} />
      </div>
      <h2 className="font-semibold text-xl">No transactions yet</h2>
      <p className="text-muted-foreground w-95 text-center">
        Start tracking your income and expenses by adding your first
        transactions
      </p>
      <AddTransactionButton />
    </div>
  );
}

export default EmptyTransactionsState;
