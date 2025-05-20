import classNames from "classnames";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TCollectionType } from "../classes/User";
import AppContext from "../contexts/AppContext";
import { walletActions } from "../features/profile/walletSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { IWeb3ReactContext, useConnectWallet } from "../hooks/useWeb3Activity";
import nftsApi from "../services/query/endpoints/nfts";
import userApi from "../services/query/endpoints/user";
import { removeEmptyProperties } from "../utils/common";
import SelectBox from "./bases/SelectBox";
import { InputSearch } from "./InputSearch";

type ItemOption = {
  label: string;
  value: string | number;
};

type Props = {
  className?: string;
  contextWeb3: IWeb3ReactContext;
};

const TransferNftsFilters = ({ className, contextWeb3 }: Props) => {
  const dispatch = useAppDispatch();
  const {
    filtersTransferNfts: filters,
    nftsListSelected,
    transferFromCryptoWallet,
  } = useAppSelector((state) => state.wallet);

  const { account, chainId } = useConnectWallet();

  const [suggestionList, setSuggestionList] = useState([]);

  const [getListSuggestWithdraw, { data }] = userApi.useLazyGetSuggestWithdrawQuery();
  const [getListSuggestUndeposit, { data: dataUndeposit }] =
    nftsApi.useLazyGetListSuggestMyNftQuery();

  const { lang } = useContext(AppContext).state;

  const itemOptions: Array<ItemOption> = [
    {
      label: lang["nft/characters"] || "",
      value: "characters",
    },
    {
      label: lang["nft/equipment"] || "",
      value: "equipment",
    },
    {
      label: lang["nft/badges"] || "",
      value: "badge",
    },
  ];

  const textNoResult = useMemo(() => {
    switch (filters.nftType) {
      case "characters":
        return `${lang["common/no-character-found"]}`;
      case "equipment":
        return `${lang["common/no-equipment-found"]}`;
      case "badge":
        return `${lang["common/no-badge-found"]}`;
      default:
        return `${lang["profile/no-data"]}`;
    }
  }, [filters.nftType, lang]);

  const handleClickSelectItem = useCallback(
    (value: string | number) => {
      dispatch(walletActions.setTransferNftState({ total: 0, nftsList: [] }));
      dispatch(
        walletActions.setTransferNftFilters({
          nftType: value as TCollectionType,
          page: 1,
          tokenId: "",
        }),
      );
    },
    [dispatch],
  );

  const handleOnSearchSubmitted = useCallback(
    (keyword: string) => {
      if (filters.tokenId === keyword) return;
      dispatch(walletActions.setTransferNftState({ total: 0, nftsList: [] }));
      dispatch(walletActions.setTransferNftFilters({ tokenId: keyword, page: 1 }));
    },
    [dispatch, filters.tokenId],
  );

  const handleOnSearchChanged = useCallback(
    (key: string) => {
      if (!key) return;
      if (transferFromCryptoWallet) {
        if (!account) return;
        return getListSuggestUndeposit(
          removeEmptyProperties({
            ...filters,
            tokenId: key,
            owner: account,
            chainId,
          }),
        );
      } else {
        getListSuggestWithdraw({
          type: filters.nftType,
          keyword: key,
        });
      }
    },
    [
      account,
      chainId,
      filters,
      getListSuggestUndeposit,
      getListSuggestWithdraw,
      transferFromCryptoWallet,
    ],
  );

  useEffect(() => {
    setSuggestionList([]);

    return () => {
      setSuggestionList([]);
    };
  }, [transferFromCryptoWallet]);

  useEffect(() => {
    if (data?.data) {
      const arr = data.data.map((item) => {
        return {
          id: item,
        };
      });
      if (!arr) return;
      setSuggestionList(arr as never);
    }
  }, [data?.data]);

  useEffect(() => {
    if (dataUndeposit?.data) {
      const arr = dataUndeposit.data.map((item) => {
        return {
          id: item.tokenId,
        };
      });
      if (!arr) return;
      setSuggestionList(arr as never);
    }
  }, [dataUndeposit?.data]);

  useEffect(() => {
    dispatch(walletActions.setTransferNftState({ total: 0, nftsList: [] }));
    if (transferFromCryptoWallet) {
      dispatch(
        walletActions.setTransferNftFilters({
          owner: account || "",
        }),
      );
    }
  }, [account, dispatch, transferFromCryptoWallet, chainId]);

  useEffect(() => {
    return () => {
      dispatch(
        walletActions.setTransferNftFilters({
          page: 1,
          nftType: "characters",
          tokenId: "",
          total: 0,
        }),
      );
    };
  }, [dispatch]);

  const renderSearchInput = useCallback(() => {
    return (
      <InputSearch
        className="w-full lg:w-[225px]"
        placeholder={
          filters.nftType === "badge" && !transferFromCryptoWallet
            ? `${lang["comp/search-by-name"]}`
            : `${lang["comp/search-by-id"]}`
        }
        handleOnSearchSubmitted={handleOnSearchSubmitted}
        listSuggestion={suggestionList}
        filterField={[{ key: "id", label: "Name" }]}
        textSearchAll={`${lang["comp/press-enter-to-search-all"]} ${filters.nftType}`}
        textNoResult={textNoResult}
        showSuggestion
        handleOnSearchChanged={handleOnSearchChanged}
        defaultValueOptions={{
          keyword: filters.tokenId || "",
          dependencies: filters.nftType || "",
        }}
      />
    );
  }, [
    filters.nftType,
    filters.tokenId,
    handleOnSearchChanged,
    handleOnSearchSubmitted,
    lang,
    suggestionList,
    textNoResult,
    transferFromCryptoWallet,
  ]);

  return (
    <div
      className={classNames(
        "flex flex-col items-stretch justify-between",
        "lg:flex-row lg:items-center",
        className,
      )}
    >
      <div className="mb-[10px] lg:mb-4 flex items-center justify-between lg:hidden bg-white dark:bg-[#232323] p-[20px] pt-0 lg:p-0">
        <div className="text-h9 text-black/50 dark:text-[#898989] flex-col flex whitespace-nowrap mr-4">
          <div className="">
            <span className="text-black dark:text-white">{nftsListSelected.length}</span>
            /5
          </div>
          {lang["wallet/items-selected"]}
        </div>
        {renderSearchInput()}
      </div>
      <div className="flex flex-row justify-between items-center w-full text-base px-[20px] py-[10px] lg:p-0">
        <div className="dark:text-[#898989] whitespace-nowrap lg:whitespace-normal">
          {filters.total}{" "}
          {filters.total === 1 ? `${lang["wallet/result"]}` : `${lang["wallet/results"]}`}
        </div>
        <div className="flex flex-row-reverse lg:flex-row items-center justify-between w-full lg:w-auto">
          <SelectBox
            options={itemOptions}
            defaultValue={filters.nftType}
            customClassName="lg:ml-4 lg:min-w-[180px] min-w-[200px] bg-white dark:bg-[#232323]"
            onChange={handleClickSelectItem}
          />
          <div className="ml-4 hidden lg:block">{renderSearchInput()}</div>
          <div className="ml-4 text-h9 text-black/50 dark:text-[#898989] flex-col lg:items-end hidden lg:flex">
            <div className="">
              <span className="text-black dark:text-white">{nftsListSelected.length}</span>
              /5
            </div>
            {lang["wallet/items-selected"]}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransferNftsFilters;
