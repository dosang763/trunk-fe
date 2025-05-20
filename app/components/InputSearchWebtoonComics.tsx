import classNames from "classnames";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Input } from "./bases/Input";
import CloseRegularIcon from "./icons/CloseRegularIcon";
import SearchIcon from "./icons/SearchIcon";

type Props = {
  className?: string;
  placeholder?: string;
  handleOnSearchChanged?: (key: string) => void;
  defaultValueOptions?: {
    keyword: string;
  };
};

export const InputSearchWebtoonComics = ({
  className,
  placeholder,
  handleOnSearchChanged,
  defaultValueOptions,
}: Props) => {
  const [keyword, setKeyWord] = useState<string>(defaultValueOptions?.keyword || "");
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOnSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement> | undefined) => {
      if (!handleOnSearchChanged) return;
      const value = e ? e.target.value : "";
      handleOnSearchChanged(value);
      setKeyWord(value);
    },
    [handleOnSearchChanged],
  );

  const handleClickClearIcon = useCallback(() => {
    setKeyWord("");
    if (!handleOnSearchChanged) return;
    handleOnSearchChanged("");
  }, [handleOnSearchChanged]);

  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (searchRef.current && !searchRef.current?.contains(event.target as Node)) {
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  useEffect(() => {
    if (!defaultValueOptions?.keyword) return;
    setKeyWord(defaultValueOptions?.keyword);
  }, [defaultValueOptions?.keyword]);

  return (
    <div
      className={classNames("block justify-self-end self-center relative", className)}
      ref={searchRef}
    >
      <div className={classNames("relative justify-self-end self-center")}>
        <Input
          type="text"
          ref={inputRef}
          className={classNames(
            "!px-[40px] w-full h-[40px] bg-white/90 dark:bg-[rgba(35,35,35,1)]",
          )}
          placeholder={placeholder}
          value={keyword}
          onChange={handleOnSearchChange}
          maxLength={100}
        />
        <div
          className={classNames(
            "btn rounded-none border-0 flex justify-center items-center absolute left-0 top-0",
            "h-full ml-[14px] cursor-default",
          )}
        >
          <div className="w-[24px] h-[24px]">
            <SearchIcon className="dark:fill-gray-3/[.83] fill-black/20" />
          </div>
        </div>
        <div
          className={classNames(
            "btn rounded-none border-0 flex justify-center items-center absolute right-0 top-0",
            "h-full mr-[14px] ml-[10px] cursor-default",
          )}
        >
          <div
            className="h-icon-sm grow-0 shrink-0 w-5 cursor-pointer"
            onClick={handleClickClearIcon}
          >
            <CloseRegularIcon
              className={classNames("fill-black dark:fill-[#B7B9BA]", {
                hidden: !keyword,
              })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
