import classNames from "classnames";
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { TCharacter } from "../../classes/Marketplace";
import { TCollectionCharacters } from "../../classes/User";
import useDebounce from "../../hooks/useDebounce";
import { Input } from "../bases/Input";
import SearchIcon from "../icons/SearchIcon";
import CloseIcon from "../icons/CloseIcon";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { marketplaceActions } from "../../features/marketplace/marketplaceSlice";
import marketplaceApi from "../../services/query/endpoints/marketplace";
import { characterActions } from "../../features/marketplace/characterSlice";
import { equipmentActions } from "../../features/marketplace/equipmentSlice";
import { badgeActions } from "../../features/marketplace/badgeSlice";
import AppContext from "../../contexts/AppContext";

export interface IListSuggestion extends Omit<TCharacter, "nft">, TCollectionCharacters {
  name: string;
}

type Props = {
  className?: string;
  searchBy: string;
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
  customClassForInput?: string;
};

export const SearchBar = ({
  className,
  searchBy,
  customClassForInput,
  showSuggestion = false,
}: Props) => {
  const dispatch = useAppDispatch();
  const { searchKey, suggestList, filter } = useAppSelector((state) => state.marketplace);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [getSuggestKey] = marketplaceApi.useLazyGetSuggestSearchKeyQuery();

  const debouncedSearchKey = useDebounce(searchKey, 200);

  const { lang } = useContext(AppContext).state;

  const textNoResult = useMemo(() => {
    switch (searchBy) {
      case "character":
        return `${lang["common/no-character-found"]}`;
      case "equipment":
        return `${lang["common/no-equipment-found"]}`;
      case "badge":
        return `${lang["common/no-badges-found"]}`;
      default:
        return `${lang["profile/no-data"]}`;
    }
  }, [lang, searchBy]);

  const handleChangeSearchKey = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.trimStart() || "";
      dispatch(marketplaceActions.setSearchKey(value));
    },
    [dispatch],
  );

  const handleSetDefaultState = useCallback(() => {
    if (filter.item === "badge") {
      dispatch(badgeActions.setDefaultState());
    }
    if (filter.item === "character") {
      dispatch(characterActions.setDefaultState());
    }
    if (filter.item === "equipment") {
      dispatch(equipmentActions.setDefaultState());
    }
  }, [dispatch, filter.item]);

  const handleClearSearchKey = useCallback(() => {
    if (filter.keyword) {
      handleSetDefaultState();
    }
    dispatch(marketplaceActions.setSearchKey(""));
    dispatch(
      marketplaceActions.handleOnChangeFilter({
        fieldName: "keyword",
        value: "",
      }),
    );
  }, [filter.keyword, dispatch, handleSetDefaultState]);

  const handleOnKeyUpChanged = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.code === "Enter" || event.keyCode === 13) {
        if (filter.keyword) {
          handleSetDefaultState();
        }
        dispatch(
          marketplaceActions.handleOnChangeFilter({
            fieldName: "keyword",
            value: searchKey,
          }),
        );
        setIsVisible(false);
        inputRef.current?.blur();
      }
    },
    [dispatch, filter.keyword, handleSetDefaultState, searchKey],
  );

  const handleFocusSearchKey = useCallback(() => {
    setIsVisible(true);
  }, []);

  const handleSelectSearchKey = useCallback(
    (value: string) => {
      if (filter.keyword !== value) {
        handleSetDefaultState();
      }
      dispatch(marketplaceActions.setSearchKey(value));
      dispatch(
        marketplaceActions.handleOnChangeFilter({
          fieldName: "keyword",
          value,
        }),
      );
      setIsVisible(false);
    },
    [dispatch, handleSetDefaultState, filter.keyword],
  );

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
    if (debouncedSearchKey) {
      getSuggestKey({
        keyword: debouncedSearchKey,
        type: searchBy === "character" ? "characters" : searchBy,
      });
    }
  }, [debouncedSearchKey, getSuggestKey, searchBy]);

  return (
    <div
      className={classNames("block justify-self-end self-center relative", className)}
      ref={searchRef}
    >
      <div className={classNames("relative justify-self-end self-center")}>
        <Input
          type="text"
          ref={inputRef}
          className={classNames("pl-[50px] pr-7 w-full", customClassForInput)}
          placeholder={
            searchBy === "badge" ? `${lang["comp/search-by-name"]}` : `${lang["comp/search-by-id"]}`
          }
          value={searchKey}
          onChange={handleChangeSearchKey}
          onKeyUp={handleOnKeyUpChanged}
          onFocus={handleFocusSearchKey}
          maxLength={100}
        />
        <div
          className={classNames(
            "btn rounded-none border-0 flex justify-center items-center absolute left-0 top-0",
            "h-full ml-[14px]",
          )}
        >
          <div className="w-[24px] h-[24px]">
            <SearchIcon className="dark:fill-gray-3/[.83] fill-black/20 !cursor-auto" />
          </div>
        </div>
        <div
          className={classNames(
            "btn rounded-none border-0 flex justify-center items-center absolute right-0 top-0",
            "h-full mr-[12px]",
          )}
          onClick={handleClearSearchKey}
        >
          <div className="w-3 h-3">
            <CloseIcon className={classNames("fill-icon-dark", { hidden: !searchKey })} />
          </div>
        </div>
      </div>
      {showSuggestion && isVisible && searchKey && (
        <div className="shadow-[0px_5px_20px_rgba(0,0,0,0.1)] bg-white dark:bg-[#2F2F2F] absolute rounded-lg w-full z-10 mt-1 py-3">
          {suggestList.length > 0 ? (
            <>
              {suggestList.slice(0, 8).map((item, index) => (
                <div
                  key={index}
                  className={classNames(
                    "py-3 px-4 text-h8 text-black/70",
                    "hover:bg-secondary-4 hover:text-secondary-3 cursor-pointer",
                    "dark:hover:bg-[rgba(0,0,0,0.2)]",
                  )}
                  onClick={() => handleSelectSearchKey(item.toString())}
                >
                  <pre className="font-primary dark:text-gray-dm">{item}</pre>
                </div>
              ))}
            </>
          ) : (
            <div className="my-7 flex flex-col items-center justify-center">
              <div className="mt-2 text-black/70 dark:text-gray-dm opacity-30 text-h8 py-3 px-4">
                {textNoResult}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
