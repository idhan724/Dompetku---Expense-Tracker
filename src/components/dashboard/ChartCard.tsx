import { motion } from "motion/react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { ArrowRight, TrendingDown, TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { formatRupiah } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { monthlyData } from "@/data/staticData";
import { avgMonthlyGrowth } from "@/lib/finance";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const chartConfig = {
  income: {
    label: "Income",
    color: "var(--income)",
  },
  expense: {
    label: "Expense",
    color: "var(--expense)",
  },
} satisfies ChartConfig;

const ranges = [3, 6, 12] as const;
type Range = (typeof ranges)[number];

function ChartCard() {
  const [range, setRange] = useState<Range>(6);

  const data = monthlyData.slice(-range);

  const ChartData = data.map((m) => ({
    month: m.month,
    income: m.earnedThisMonth,
    expense: m.spentThisMonth,
  }));

  const IncomeGrowthMonth = avgMonthlyGrowth(
    data,
    (m) => m.earnedThisMonth,
    range,
  );

  const isDownGrowth = IncomeGrowthMonth !== null && IncomeGrowthMonth < 0;
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{duration: 0.8, ease: "easeOut"}}
      className="lg:col-span-2"
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Income vs Expense Trend</h2>
              <span className="text-muted-foreground">
                {range}-month trend of income and expense
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Select
                value={range.toString()}
                onValueChange={(v) => {
                  const selected = ranges.find((r) => r.toString() === v)
                  if (selected) setRange(selected)
                  
                }}
              >
                <SelectTrigger className="w-[120px]">
                  <SelectValue>{range} Months</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {ranges.map((r) => (
                    <SelectItem key={r} value={r.toString()}>
                      {r} Months
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[240px] w-full">
            <AreaChart
              accessibilityLayer
              data={ChartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    formatter={(value, name, item) => (
                      <>
                        <div
                          className="h-2 w-2.5 shrink-0 rounded-[2px]"
                          style={{
                            backgroundColor: item.color,
                          }}
                        />
                        <div className="flex flex-1 justify-between gap-2 leading-none">
                          <span className="text-muted-foreground">
                            {chartConfig[name as keyof typeof chartConfig]
                              ?.label ?? name}
                          </span>
                          <span className="text-foreground font-mono font-medium tabular-nums">
                            : {formatRupiah(Number(value))}
                          </span>
                        </div>
                      </>
                    )}
                  />
                }
              />
              <defs>
                <linearGradient id="fillIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-income)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-income)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
                <linearGradient id="fillExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-expense)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-expense)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
              <Area
                dataKey="expense"
                type="natural"
                fill="url(#fillExpense)"
                fillOpacity={0.4}
                stroke="var(--color-expense)"
                stackId="a"
              />
              <Area
                dataKey="income"
                type="natural"
                fill="url(#fillIncome)"
                fillOpacity={0.4}
                stroke="var(--color-income)"
                stackId="a"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
        <div className="flex items-center gap-4 mx-auto my-3">
          <div className="flex items-center gap-2">
            <div className="bg-income-deep h-3 w-3 rounded-full" />
            <span className="text-muted-foreground">Income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-expense-deep h-3 w-3 rounded-full" />
            <span className="text-muted-foreground">Expense</span>
          </div>
        </div>
        <div className="flex items-center justify-between px-5">
          <div className="flex items-center gap-2">
            {isDownGrowth ? (
              <TrendingDown className="text-expense-deep" />
            ) : (
              <TrendingUp className="text-income-deep" />
            )}
            <p>
              {IncomeGrowthMonth !== null
                ? `Income ${isDownGrowth ? "fell" : "grew"} by ${Math.abs(IncomeGrowthMonth)}% across the last ${range} months.`
                : "There's no data available for comparison."}{" "}
            </p>
          </div>
          <Button variant="ghost">
            Detailed Analytics <ArrowRight />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

export default ChartCard;
