import classNames from "classnames";
import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { TCollectionCharacters } from "../classes/User";
import AppContext from "../contexts/AppContext";
import useDebounce from "../hooks/useDebounce";
import { Input } from "./bases/Input";
import CloseRegularIcon from "./icons/CloseRegularIcon";
import SearchIcon from "./icons/SearchIcon";

export interface IListSuggestion extends TCollectionCharacters {
  name: string;
}

type Props = {
  className?: string;
  placeholder?: string;
  handleOnSearchChanged?: (key: string) => void;
  handleOnSearchSubmitted?: (key: string) => void;
  listSuggestion?: IListSuggestion[];
  showSuggestion?: boolean;
  textSearchAll?: string;
  textNoResult?: string;
  filterField?: {
    label: string;
    key: keyof IListSuggestion;
  }[];
  defaultValueOptions?: {
    keyword: string;
    dependencies: string;
  };
};

export const InputSearch = ({
  className,
  placeholder,
  handleOnSearchChanged,
  handleOnSearchSubmitted,
  listSuggestion,
  textSearchAll,
  textNoResult,
  filterField,
  showSuggestion = false,
  defaultValueOptions,
}: Props) => {
  const [keyword, setKeyWord] = useState<string>(defaultValueOptions?.keyword || "");
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { lang } = useContext(AppContext).state;

  const keySearch = useDebounce(keyword, 200);

  const handleOnSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement> | undefined) => {
      if (!handleOnSearchChanged) return;
      const value = e ? e.target.value : "";
      handleOnSearchChanged(value);
      setKeyWord(value);
      setIsVisible(true);
    },
    [handleOnSearchChanged],
  );

  const handleOnKeyUpChanged = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (!handleOnSearchSubmitted) return;
      if (event.code === "Enter" || event.keyCode === 13) {
        handleOnSearchSubmitted(keyword);
        setIsVisible(false);
        inputRef.current?.blur();
      }
    },
    [handleOnSearchSubmitted, keyword],
  );

  const handleClickItemSearch = useCallback(
    (key?: string) => {
      if (!key) return;
      if (!handleOnSearchSubmitted) return;
      handleOnSearchSubmitted(key);
      setKeyWord(key);
      setIsVisible(false);
    },
    [handleOnSearchSubmitted],
  );

  const handleFocusSearchKey = useCallback(() => {
    setIsVisible(true);
  }, []);

  const handleClickClearIcon = useCallback(() => {
    setKeyWord("");
    if (!handleOnSearchSubmitted) return;
    handleOnSearchSubmitted("");
  }, [handleOnSearchSubmitted]);

  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (searchRef.current && !searchRef.current?.contains(event.target as Node)) {
        setIsVisible(false);
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  useEffect(() => {
    if (!defaultValueOptions?.dependencies) return;
    setKeyWord(defaultValueOptions?.keyword);
  }, [defaultValueOptions?.keyword, defaultValueOptions?.dependencies]);

  return (
    <div
      className={classNames("block justify-self-end self-center relative", className)}
      ref={searchRef}
    >
      <div className={classNames("relative justify-self-end self-center")}>
        <Input
          type="text"
          ref={inputRef}
          className={classNames("!px-[40px] w-full")}
          placeholder={placeholder}
          value={keyword}
          onChange={handleOnSearchChange}
          onKeyUp={handleOnKeyUpChanged}
          onFocus={handleFocusSearchKey}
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
      {showSuggestion && isVisible && keyword && (
        <div className="shadow-[0px_5px_20px_rgba(0,0,0,0.1)] bg-white absolute rounded-lg w-fit z-10 mt-1 py-3 min-w-full dark:bg-[#2F2F2F]">
          {listSuggestion?.length && filterField ? (
            <>
              {filterField.map((filter, i: number) => {
                return (
                  <div key={i}>
                    {listSuggestion
                      .filter((item) =>
                        item[filter.key]
                          ?.toString()
                          ?.toLowerCase()
                          ?.includes(keySearch.trim().toLowerCase()),
                      )
                      .slice(0, 8)
                      .map((item: IListSuggestion, index: number) => {
                        return (
                          <div
                            key={index}
                            className={classNames(
                              "py-3 px-4 text-base text-black/70 dark:text-[#B7B9BA]",
                              "hover:bg-secondary-4 hover:text-secondary-3 cursor-pointer",
                              "hover:dark:bg-black/20 hover:dark:text-secondary-3",
                            )}
                            onClick={() => handleClickItemSearch(item[filter.key]?.toString())}
                          >
                            <pre className="font-primary">{item[filter.key]?.toString()}</pre>
                          </div>
                        );
                      })}
                  </div>
                );
              })}
              <div
                className="text-black/70 dark:text-[#B7B9BA] whitespace-nowrap text-base py-3 px-4 cursor-pointer"
                onClick={() => handleClickItemSearch(keyword)}
              >
                {textSearchAll}
              </div>
            </>
          ) : (
            <div className="my-7 flex flex-col items-center justify-center">
              <div className="mt-2 text-black/70 dark:text-[#B7B9BA] opacity-30 text-base py-3 px-4">
                {textNoResult || `${lang["profile/no-data"]}`}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
