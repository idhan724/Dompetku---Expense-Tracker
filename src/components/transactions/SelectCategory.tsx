import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALL_CATEGORIES, type CategoryId } from "@/lib/category";
import { useTransactionStore } from "@/store/transactionStore";


function SelectCategory() {
  const filter = useTransactionStore((s) => s.filters);
  const setFilter = useTransactionStore((s) => s.setFilter);
  return (
    <Select
      value={filter.category}
      onValueChange={(c) => setFilter({category: c as CategoryId})}
    >
      <SelectTrigger className="md:w-[200px] w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All Category">All Category</SelectItem>
        {ALL_CATEGORIES.map((c) => (
          <SelectItem key={c.id} value={c.id}>
            {c.id}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default SelectCategory;
