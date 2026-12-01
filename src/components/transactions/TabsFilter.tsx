import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TabsFilterProps {
  value: string;
  onChange: (value: string) => void;
}

function TabsFilter({value, onChange}: TabsFilterProps) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList>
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
