import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useTransactionStore } from "@/store/transactionStore";
import { Search } from "lucide-react";

function SearchInput() {
  const filter = useTransactionStore((s) => s.filters);
  const filteredTransactions = useTransactionStore((s) => s.getFilteredTransactions)
  const setFilter = useTransactionStore((s) => s.setFilter);

  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput
        type="search"
        value={filter.search}
        onChange={(e) => setFilter({search: e.target.value})}
        placeholder="Search..."
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        {filteredTransactions().length} {filteredTransactions().length === 1 ? "Result" : "Results"}
      </InputGroupAddon>
    </InputGroup>
  );
}

export default SearchInput;
