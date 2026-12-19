import * as React from "react";
import MonthSlider from "@/components/dashboard/MonthSlider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import StatsCards from "@/components/dashboard/StatsCards";
import ChartCard from "@/components/dashboard/ChartCard";
import { monthlyData } from "@/data/staticData";
import { isCurrentMonth } from "@/lib/month";
import BudgetManagerCard from "@/components/dashboard/BudgetManagerCard";
import RecentTransactionsCard from "@/components/dashboard/RecentTransactionsCard";
import { exportTransactionsToCsv } from "@/lib/exportCsv";
import AddTransactionButton from "@/components/transactions/AddTransactionButton";
import { useTransactionStore } from "@/store/transactionStore";
import { useMonthStore } from "@/store/monthStore";

function Dashboard() {
  const currentMonth = useMonthStore((m) => m.currentMonth)

  const setCurrentMonth = useMonthStore((m) => m.setCurrentMonth)

  const { year, month} = monthlyData[currentMonth];

  const allTransactions = useTransactionStore((t) => t.transactions)

  const handleExport = () => {
    const monthTransactions = allTransactions.filter((t) => {
      const [, m, y] = t.date.split(" ");
      return m === month && Number(y) === year
    })

    exportTransactionsToCsv(monthTransactions, `dompetku-${month}-${year}.csv`)
  }
  
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex flex-col items-center gap-1">
          <span className="text-foreground text-md font-medium">{year}</span>

          <div className="flex flex-col items-center gap-2 lg:relative lg:block">
            <MonthSlider value={currentMonth} onChange={setCurrentMonth} />

            {isCurrentMonth(currentMonth) && (
              <Badge className="text-income-deep bg-income-light p-3 text-sm lg:absolute lg:top-1/2 lg:left-full lg:ml-4 lg:-translate-y-1/2">
                This Month
              </Badge>
            )}
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 lg:flex-row">
          <Button variant="secondary" className="w-full lg:w-auto" onClick={handleExport}>
            <Download />
            Export CSV
          </Button>
          <AddTransactionButton />
        </div>
      </div>
      <StatsCards month={currentMonth} />
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard />
        <BudgetManagerCard month={currentMonth}/>
      </div>
      <RecentTransactionsCard month={month}/>
    </>
  );
}

export default Dashboard;
