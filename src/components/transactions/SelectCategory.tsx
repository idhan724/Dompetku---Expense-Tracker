import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALL_CATEGORIES, getCategory } from "@/lib/category";

interface SelectCategoryProps {
  value: string;
  onChange: (category: string) => void;
}


function SelectCategory({ value, onChange }: SelectCategoryProps) {
  return (
    <Select
      value={value}
      onValueChange={(c) => {
        if (c === null) return;
        const selected = getCategory(c);
        onChange(selected ? selected.id : "All Category");
      }}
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
