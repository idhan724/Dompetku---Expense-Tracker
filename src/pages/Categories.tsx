import StatsCategoriesCards from "@/components/categories/StatsCategoriesCards";
import MonthSlider from "@/components/dashboard/MonthSlider";
import { useMonthStore } from "@/store/monthStore";

function Categories() {
  const currentMonth = useMonthStore((m) => m.currentMonth);

  const setCurrentMonth = useMonthStore((m) => m.setCurrentMonth);
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <section>
          <h1 className="font-bold text-2xl md:text-3xl">
            Categories and Budgets
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm">
            Organize your income and expense categories.
          </p>
        </section>
        <MonthSlider value={currentMonth} onChange={setCurrentMonth} />
      </div>

      <StatsCategoriesCards />
    </div>
  );
}

export default Categories;
