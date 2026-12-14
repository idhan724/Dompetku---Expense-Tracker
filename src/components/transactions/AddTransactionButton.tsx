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
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type typesCategory,
} from "@/lib/category";
import { Textarea } from "@/components/ui/textarea";
import CustomCategoryButton from "./CustomCategoryButton";
import { useCategoryStore } from "@/store/categoryStore";
import { PAYMENT_METHOD, type PaymentMethod } from "@/types";

function AddTransactionButton() {
  const [open, setOpen] = useState(false);
  const categories = useCategoryStore((c) => c.categories)
  const type = useCategoryStore((c) => c.types);
  const setType = useCategoryStore((c) => c.setType);
  const activeCategory = useCategoryStore((c) => c.activeCategory);
  const filteredCategories = categories.filter((c) => c.type === type)
  const setActiveCategory = useCategoryStore((c) => c.setActiveCategory);
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState<PaymentMethod | "">("");

  const selected = categories.find(
    (c) => c.id === activeCategory && c.type === type,
  );

  const Icon = selected?.icon;

  const handleTypeChange = (t: typesCategory) => {
    setType(t);
    setActiveCategory(
      t === "income" ? INCOME_CATEGORIES[0].id : EXPENSE_CATEGORIES[0].id,
    );
  };

  const isIncome = type === "income";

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
              {["expense", "income"].map((t) => (
                <TabsTrigger
                  key={t}
                  value={t}
                  className={cn(
                    isIncome
                      ? "data-active:bg-income-light data-active:text-income-deep data-active:hover:text-income-deep"
                      : "data-active:bg-expense-light data-active:text-expense-deep data-active:hover:text-expense-deep",
                  )}
                >
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full",
                      t === "income" ? "bg-income-deep" : "bg-expense-deep",
                    )}
                  />
                  <span className="capitalize">{t}</span>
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
                {isIncome ? "+" : "-"}Rp.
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
                {filteredCategories.length}{" "}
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
                      isIncome ? "text-income-deep" : "text-expense-deep",
                    )}
                  />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-muted-foreground">
                  {selected?.shortLabel}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selected?.label}
                </p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {filteredCategories.map((c) => {
                const isSelected = activeCategory === c.id;
                return (
                  <Button
                    key={c.id}
                    variant="outline"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(c.id)}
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
              <CustomCategoryButton />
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
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-widest text-slate-500">
              Payment Method
            </p>
            <div
              className="flex gap-3 items-center"
              role="group"
              aria-label="Payment Method"
              aria-describedby={errors.payment ? "payment-error" : undefined}
            >
              {PAYMENT_METHOD.map((p) => {
                const isSelected = payment === p;
                return (
                  <Button
                    key={p}
                    type="button"
                    variant="outline"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setPayment(p);
                      setErrors((prev) => ({ ...prev, payment: undefined }));
                    }}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-lg border-2 border-slate-200 bg-slate-50 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:border-slate-400 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                      isSelected &&
                        (isIncome
                          ? "bg-income-light text-income-deep"
                          : "bg-expense-light text-expense-deep"),
                    )}
                  >
                    {p}
                  </Button>
                );
              })}
            </div>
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
