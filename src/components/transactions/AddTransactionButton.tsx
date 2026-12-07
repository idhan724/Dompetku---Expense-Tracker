import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "cn";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type CategoryId,
} from "@/lib/category";
import { Textarea } from "@/components/ui/textarea";
import CustomCategoryButton from "./CustomCategoryButton";

function AddTransactionButton() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("Expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<CategoryId>(
    type === "Expense" ? EXPENSE_CATEGORIES[0].id : INCOME_CATEGORIES[0].id,
  );

  const Icon =
    type === "Expense"
      ? ALL_CATEGORIES.find((c) => c.id === category && c.type === "expense")
          ?.icon
      : ALL_CATEGORIES.find((c) => c.id === category && c.type === "income")
          ?.icon;

  const handleTypeChange = (t: string) => {
    setType(t);
    setCategory(
      t === "Expense" ? EXPENSE_CATEGORIES[0].id : INCOME_CATEGORIES[0].id,
    );
  };

  const isIncome = type === "Income";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <Plus />
            Add Transaction
          </Button>
        }
      />
      <DialogContent showCloseButton={true} className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>New Transaction</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Tabs value={type} onValueChange={handleTypeChange}>
            <TabsList className="grid grid-cols-2 w-full">
              {["Expense", "Income"].map((t) => (
                <TabsTrigger
                  key={t}
                  value={t}
                  className={cn(
                    t === "Expense"
                      ? "data-active:bg-expense-light data-active:text-expense-deep data-active:hover:text-expense-deep"
                      : "data-active:bg-income-light data-active:text-income-deep data-active:hover:text-income-deep",
                  )}
                >
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full",
                      t === "Expense" ? "bg-expense-deep" : "bg-income-deep",
                    )}
                  />{" "}
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="rounded-2xl py-6 bg-slate-50 text-center space-y-2">
            <p className="text-xs font-medium tracking-widest text-slate-500">
              ENTRY AMOUNT
            </p>
            <label className="flex cursor-text items-center justify-center text-5xl font-bold">
              <span
                className={isIncome ? "text-income-deep" : "text-expense-deep"}
              >
                {type === "Expense" ? "-" : "+"}Rp.
              </span>
              <Input
                type="text"
                inputMode="numeric"
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
                placeholder="0"
                style={{ width: `${(amount || "0").length}ch` }}
                className="ml-2 h-auto min-w-0 border-0 bg-transparent p-0 text-5xl font-bold shadow-none focus-visible:ring-0 md:text-5xl placeholder:text-slate-300 text-slate-900"
              />
            </label>
          </div>
          <div>
            <div className="flex justify-between">
              <p className="text-xs font-medium tracking-widest text-slate-500">
                Category
              </p>
              <p className="text-xs font-medium tracking-widest text-slate-500">
                {isIncome
                  ? INCOME_CATEGORIES.length
                  : EXPENSE_CATEGORIES.length}
                Categories
              </p>
            </div>
            <div className="flex gap-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-50 py-1 px-3 mt-1">
              <div
                className={cn(
                  isIncome ? "bg-income-light" : "bg-expense-light",
                  "rounded-xl p-3",
                )}
              >
                {Icon && (
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      type === "Expense"
                        ? "text-expense-deep"
                        : "text-income-deep",
                    )}
                  />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-muted-foreground">
                  {ALL_CATEGORIES.find((c) => c.id === category)?.shortLabel}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isIncome
                    ? ALL_CATEGORIES.find(
                        (c) => c.id === category && c.type === "income",
                      )?.label
                    : ALL_CATEGORIES.find(
                        (c) => c.id === category && c.type === "expense",
                      )?.label}
                </p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(isIncome
                ? ALL_CATEGORIES.filter((c) => c.type === "income")
                : ALL_CATEGORIES.filter((c) => c.type === "expense")
              ).map((c) => {
                const isSelected = category === c.id;
                return (
                  <Button
                    key={c.id}
                    variant="outline"
                    aria-pressed={isSelected}
                    onClick={() => setCategory(c.id)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-lg border-2 border-slate-200 bg-slate-50 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:border-slate-400 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                      isSelected &&
                        (isIncome
                          ? "bg-income-light text-income-deep"
                          : "bg-expense-light text-expense-deep"),
                    )}
                  >
                    <c.icon
                      className={cn(
                        "h-4 w-4",
                        c.textColor,
                        isSelected &&
                          (isIncome ? "text-income-deep" : "text-expense-deep"),
                      )}
                    />
                    {c.shortLabel}
                  </Button>
                );
              })}
              <CustomCategoryButton type={type} onAdd={setCategory} />
            </div>
          </div>
          <FieldGroup>
            <Field>
              <Label className="text-xs font-medium tracking-widest text-slate-500">
                Transaction Name
              </Label>
              <Input placeholder="Enter a Transaction Name" />
            </Field>
            <Field>
              <Label className="text-xs font-medium tracking-widest text-slate-500">
                Description (Optional)
              </Label>
              <Textarea placeholder="Enter a Description" className="h-32" />
            </Field>
          </FieldGroup>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button type="submit">Add Transaction</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddTransactionButton;
