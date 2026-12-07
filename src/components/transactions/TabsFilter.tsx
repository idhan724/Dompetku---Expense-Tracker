import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TabsFilterProps {
  value: string;
  onChange: (value: string) => void;
}

function TabsFilter({value, onChange}: TabsFilterProps) {
  return (
    <Tabs value={value} onValueChange={onChange} className="w-full lg:w-fit max-w-xs md:max-w-none">
      <TabsList className="grid w-full grid-cols-3">
        {["All", "Income", "Expense"].map((tab) => (
          <TabsTrigger key={tab} value={tab}>
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

export default TabsFilter
