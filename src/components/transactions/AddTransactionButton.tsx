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
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type typesCategory,
} from "@/lib/category";
import { Textarea } from "@/components/ui/textarea";
import CustomCategoryButton from "@/components/transactions/CustomCategoryButton";
import { useCategoryStore } from "@/store/categoryStore";
import { PAYMENT_METHOD, type PaymentMethod } from "@/types";
import { useTransactionStore } from "@/store/transactionStore";

function AddTransactionButton() {
  const [open, setOpen] = useState(false);
  const categories = useCategoryStore((c) => c.categories);
  const type = useCategoryStore((c) => c.types);
  const setType = useCategoryStore((c) => c.setType);
  const activeCategory = useCategoryStore((c) => c.activeCategory);
  const setActiveCategory = useCategoryStore((c) => c.setActiveCategory);
  const filteredCategories = categories.filter((c) => c.type === type);
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState<PaymentMethod | "">("");
  const addTransaction = useTransactionStore((c) => c.addTransaction);
  const [errors, setErrors] = useState<{
    amount?: string;
    name?: string;
    payment?: string;
  }>({});

  const selected = categories.find(
    (c) => c.id === activeCategory && c.type === type,
  );

  const Icon = selected?.icon;

  const handleAddTransactions = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = (formData.get("name") as string).trim();
    const description = formData.get("desc") as string;
    const value = Number(amount);

    const newErrors: typeof errors = {};
    if (!name) newErrors.name = "Transaction name is required";
    if (!value) newErrors.amount = "Amount is required";
    if (!payment) newErrors.payment = "Select a payment method";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0 || !payment) return;

    const now = new Date();

    const newTransactions = {
      id: crypto.randomUUID(),
      name,
      day: now.getDate(),
      description,
      amount: value,
      paymentMethod: payment,
      categoryId: activeCategory,
      date: `${now.getDate()} ${now.toLocaleString("en-US", { month: "short" })} ${now.getFullYear()}`,
    };

    addTransaction(newTransactions);
    setAmount("");
    setPayment("");
    handleTypeChange("expense")

    setOpen(false);
  };

  const handleTypeChange = (t: typesCategory) => {
    setType(t);
    setActiveCategory(
      t === "income" ? INCOME_CATEGORIES[0].id : EXPENSE_CATEGORIES[0].id,
    );
  };

  const isIncome = type === "income";

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);

        if (!o) {
          setErrors({});
          setAmount("");
          setPayment("");
          handleTypeChange("expense");
        }
      }}
    >
      <DialogTrigger
        render={
          <Button>
            <Plus />
            Add Transaction
          </Button>
        }
      />
      <DialogContent
        showCloseButton={true}
        className="sm:max-w-xl max-h-[90dvh] flex flex-col"
      >
        <DialogHeader>
          <DialogTitle>New Transaction</DialogTitle>
        </DialogHeader>
        <form
          id="add-transaction-form"
          onSubmit={handleAddTransactions}
          className="overflow-y-auto pe-3 space-y-4"
        >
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
            <Label className="flex cursor-text items-center justify-center text-5xl font-bold">
              <span
                className={isIncome ? "text-income-deep" : "text-expense-deep"}
              >
                {isIncome ? "+" : "-"}Rp.
              </span>
              <Input
                type="text"
                inputMode="numeric"
                aria-invalid={!!errors.amount}
                aria-describedby={errors.amount ? "amount-error" : undefined}
                aria-label="Transaction amount"
                autoFocus
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value.replace(/\D/g, ""));
                  setErrors((p) => ({ ...p, amount: undefined }));
                }}
                placeholder="0"
                style={{ width: `${(amount || "0").length}ch` }}
                className="ml-2 h-auto min-w-0 border-0 bg-transparent p-0 text-5xl font-bold shadow-none focus-visible:ring-0 md:text-5xl placeholder:text-slate-300 text-slate-900"
              />
            </Label>
            {errors.amount && (
              <p id="amount-error" role="alert" className="text-sm text-destructive">{errors.amount}</p>
            )}
          </div>
          <div>
            <div className="flex justify-between">
              <p className="text-xs font-medium tracking-widest text-slate-500">
                Category
              </p>
              <p className="text-xs font-medium tracking-widest text-slate-500">
                {filteredCategories.length} Categories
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
            <div
              className="mt-2 grid grid-cols-3 gap-2"
              role="group"
              aria-label="Select Categories"
            >
              {filteredCategories.map((c) => {
                const isSelected = activeCategory === c.id;
                return (
                  <Button
                    key={c.id}
                    type="button"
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
            <Field data-invalid={!!errors.name}>
              <Label
                htmlFor="name"
                className="text-xs font-medium tracking-widest text-slate-500"
              >
                Transaction Name
              </Label>
              <Input
                id="name"
                name="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                placeholder="Enter a Transaction Name"
                onChange={() => setErrors((p) => ({ ...p, name: undefined }))}
              />
              {errors.name && <FieldError id="name-error">{errors.name}</FieldError>}
            </Field>
            <Field>
              <Label
                htmlFor="desc"
                className="text-xs font-medium tracking-widest text-slate-500"
              >
                Description (Optional)
              </Label>
              <Textarea
                id="desc"
                name="desc"
                placeholder="Enter a Description"
                className="h-32"
              />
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
            {errors.payment && (
              <p id="payment-error" role="alert" className="text-sm text-destructive">
                {errors.payment}
              </p>
            )}
          </div>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button form="add-transaction-form" type="submit">
            Add Transaction
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddTransactionButton;
