import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (v: string) => void;
  resultCount: number;
}

function SearchInput({ value, onChange, resultCount }: SearchInputProps) {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search..."
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        {resultCount} {resultCount === 1 ? "Result" : "Results"}
      </InputGroupAddon>
    </InputGroup>
  );
}

export default SearchInput;
