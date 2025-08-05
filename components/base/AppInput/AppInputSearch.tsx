import Search24Icon from "@/public/icons/search24.svg";

import AppInput from ".";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import useDebounce from "@/hooks/useDebounce";

interface IAppInputSearchProps {
  debounceDelay?: number;
  onSearch?: (query: string) => void;
  searchOnMount?: boolean;
}
const AppInputSearch = ({
  debounceDelay = 300,
  searchOnMount = false,
  onSearch,
}: IAppInputSearchProps) => {
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce(query, debounceDelay);
  const isFirstRun = useRef(!searchOnMount);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    const trimmedValue = newValue.trimStart();
    setQuery(trimmedValue);
  };

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    onSearch?.(debouncedQuery);
  }, [debouncedQuery, onSearch]);
  return (
    <AppInput
      type="text"
      variant="outlined"
      renderPrefixInput={<Search24Icon />}
      placeholder="Search for Title"
      className=""
      classNameRoot="max-w-[500px] w-full bg-tertiary/8"
      onChange={handleInputChange}
    />
  );
};

export default AppInputSearch;
