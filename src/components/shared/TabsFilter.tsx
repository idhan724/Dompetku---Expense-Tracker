import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TABS_FILTER, type TabFilter } from "@/types";

interface TabsFilterProps {
  value: TabFilter;
  onChange: (v: TabFilter) => void;
}

function TabsFilter({ value, onChange }: TabsFilterProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(v) => onChange(v as TabFilter)}
      className="w-full lg:w-fit max-w-xs md:max-w-none"
    >
      <TabsList className="grid w-full grid-cols-3">
        {TABS_FILTER.map((tab) => (
          <TabsTrigger key={tab} value={tab} className="capitalize">
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

export default TabsFilter;
