import cn from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  TBadgeCollectionType,
  TCollectionQuery,
  TCollectionType,
  TStatusInUseType,
} from "../classes/User";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { collectionActions } from "../features/profile/collectionSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useConnectWallet } from "../hooks/useWeb3Activity";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import userApi from "../services/query/endpoints/user";
import { InputSearch } from "./InputSearch";
import MyAccountPanel from "./MyAccountPanel";
import MyActivitiesPanel from "./MyActivitiesPanel";
import { MyCollection } from "./MyCollection";
import MyWallet from "./MyWallet";
import CheckBox from "./bases/CheckBox";
import SelectBox from "./bases/SelectBox";
import SelectNetworkDropdown from "./commons/SelectNetworkDropdown";
import ReferralLinkPanel from "./ReferralLinkPanel";
import { CreatorRewardsComponent } from "./CreatorRewardsComponent";

type TabOption = {
  label: string;
  value: string;
  iconName:
    | "my-profile"
    | "my-collection"
    | "my-wallet"
    | "my-customer-service"
    | "creator-rewards";
};

export interface IFiltersCollection extends TCollectionQuery {
  total: number;
  totalPage: number;
}

const MyProfileComponent = () => {
  const { transferFromCryptoWallet, tabSelected } = useAppSelector((state) => state.wallet);
  const { filters, total } = useAppSelector((state) => state.collection);
  const { account, chainId, isConnected } = useConnectWallet();
  const [isMobile] = useWindowResizeMobile(1024);

  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const route = useRouter();

  useEffect(() => {
    if (userProfile && !userProfile.webtoonAuthor && route.query.tab === "creator-rewards") {
      route.push("/my-profile/?tab=my-profile");
    }
  }, [userProfile, route.query.tab]);

  const [suggestionList, setSuggestionList] = useState([]);
  const dispatch = useAppDispatch();

  const { lang } = useContext(AppContext).state;

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const itemOptions = [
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
    {
      label: lang["nft/gift-boxes"] || "",
      value: "gift-box",
    },
  ];

  const equipmentStatusOptions = useMemo(() => {
    return [
      {
        label: lang["status/all"] || "",
        value: "None",
      },
      {
        label: lang["status/in-use"] || "",
        value: "InUse",
      },
      {
        label: lang["status/not-in-use"] || "",
        value: "NotInUse",
      },
    ];
  }, [lang]);

  const badgesStatusOptions = useMemo(() => {
    return [
      {
        label: lang["status/all"] || "",
        value: "all",
      },
      {
        label: lang["status/claimed"] || "",
        value: "claimed",
      },
      {
        label: lang["status/unclaimed"] || "",
        value: "unclaimed",
      },
    ];
  }, [lang]);

  const tabOptions: Array<TabOption> = useMemo(() => {
    const tabs = [
      {
        label: lang["profile/my-profile"] || "",
        value: ROUTER.MY_PROFILE,
        iconName: "my-profile",
      },
      {
        label: lang["profile/my-collection"] || "",
        value: ROUTER.MY_COLLECTION,
        iconName: "my-collection",
      },
      {
        label: lang["profile/my-wallet"] || "",
        value: ROUTER.MY_WALLET,
        iconName: "my-wallet",
      },
    ] as Array<TabOption>;

    if (
      userProfile?.webtoonAuthor &&
      userProfile?.webtoonAuthor?.address === account &&
      isConnected
    ) {
      tabs.push({
        label: lang["profile/creator-rewards"] || "",
        value: ROUTER.CREATOR_REWARDS,
        iconName: "creator-rewards",
      });
    }

    return tabs;
  }, [lang, userProfile, account, isConnected]);

  const textNoResult = useMemo(() => {
    switch (filters.type) {
      case "characters":
        return `${lang["common/no-character-found"]}`;
      case "equipment":
        return `${lang["common/no-equipment-found"]}`;
      case "badge":
        return `${lang["common/no-badges-found"]}`;
      default:
        return `${lang["profile/no-data"]}`;
    }
  }, [filters.type, lang]);

  const [getListSuggestCollection, { data, isSuccess }] =
    userApi.useLazyGetSuggestCollectionQuery();

  const handleSelectTab = useCallback(
    (tab: string) => {
      route.push(tab);
    },
    [route],
  );

  const handleClickSelectItem = useCallback(
    (value: string | number) => {
      dispatch(collectionActions.resetCollectionState());
      dispatch(collectionActions.resetFilterCollectionState());
      dispatch(
        collectionActions.setCollectionFilters({
          type: value as TCollectionType,
          page: 1,
          keyword: "",
        }),
      );
    },
    [dispatch],
  );

  const handleClickSelectStatus = useCallback(
    (value: string | number) => {
      dispatch(collectionActions.setCollectionState({ total: 0, collectionList: [] }));
      dispatch(
        collectionActions.setCollectionFilters({
          page: 1,
          statusInUse: value as TStatusInUseType,
        }),
      );
    },
    [dispatch],
  );

  const handleClickSelectBadgeType = useCallback(
    (value: string | number) => {
      dispatch(collectionActions.setCollectionState({ total: 0, collectionList: [] }));
      dispatch(
        collectionActions.setCollectionFilters({
          page: 1,
          badgeType: value as TBadgeCollectionType,
        }),
      );
    },
    [dispatch],
  );

  const handleOnSearchSubmitted = useCallback(
    (keyword: string) => {
      dispatch(collectionActions.setCollectionState({ total: 0, collectionList: [] }));
      dispatch(collectionActions.setCollectionFilters({ keyword, page: 1 }));
    },
    [dispatch],
  );

  useEffect(() => {
    if (isSuccess) {
      const arr = data?.data.map((item) => {
        return {
          id: item,
        };
      });
      if (!arr) return;
      setSuggestionList(arr as never);
    }
  }, [data?.data, isSuccess]);

  const renderTabOptionItem = useCallback(
    (item: TabOption, index: number): React.ReactElement => {
      return (
        <div
          key={index}
          className={cn(
            "uppercase",
            "cursor-pointer grow lg:grow-0",
            "transition-all ease-in",
            "py-[19px]",
            {
              "text-black dark:text-white/90 pb-[15px] border-b-[4px] border-black dark:border-white/90":
                route.query.tab === item.iconName ||
                (!route.query.tab && item.iconName === "my-profile"),
            },
            {
              "lg:!flex-col tablet-3:!flex-row":
                route.query.tab === "my-collection" && filters.type !== "gift-box",
            },
          )}
          onClick={() => handleSelectTab(item.value)}
        >
          <div
            className={cn(
              "font-bold text-center",
              "text-caption-2 tracking-normal lg:text-caption-0",
            )}
          >
            {item.label}
          </div>
        </div>
      );
    },
    [handleSelectTab, route.query.tab, filters],
  );

  const renderInputSearch = useCallback(
    (className?: string) => {
      return (
        <InputSearch
          className={className}
          placeholder={
            filters.type === "badge"
              ? `${lang["comp/search-by-name-1"]}`
              : `${lang["comp/search-by-id"]}`
          }
          handleOnSearchSubmitted={handleOnSearchSubmitted}
          listSuggestion={suggestionList}
          filterField={[{ key: "id", label: "Name" }]}
          textSearchAll={`Press Enter to search all ${filters.type}`}
          textNoResult={textNoResult}
          showSuggestion
          handleOnSearchChanged={(e) => {
            if (!e) return;
            getListSuggestCollection({
              type: filters.type,
              keyword: e,
            });
          }}
          defaultValueOptions={{
            dependencies: filters.type || "",
            keyword: filters.keyword || "",
          }}
        />
      );
    },
    [
      filters.keyword,
      filters.type,
      getListSuggestCollection,
      handleOnSearchSubmitted,
      lang,
      suggestionList,
      textNoResult,
    ],
  );

  const renderFilter = useCallback((): React.ReactNode => {
    switch (route.query.tab) {
      case "my-collection": {
        return (
          <div className="w-full grid grid-cols-[1fr_2fr] lg:grid-cols-[7fr_3fr_1fr] xl:grid-cols-[6fr_5fr_1fr] bg-white dark:bg-[#232323] lg:!bg-transparent p-[20px] lg:!px-0 lg:!py-[35px] gap-5">
            <div className="flex flex-row items-center justify-center lg:justify-start col-span-2 lg:col-span-1 gap-1">
              {itemOptions.map((item, index) => (
                <div
                  key={`collection ${index}`}
                  className={cn(
                    "flex items-center justify-center cursor-pointer",
                    "text-[10px] xs:text-[12px] md:text-[14px] lg:text-[16px] text-black dark:text-white px-[10px] lg:px-[15px] xl:px-[20px] py-2",
                    "bg-black/5 dark:bg-white/10 rounded-[10px]",
                    { "!bg-[#E42D25] !text-white": item.value === filters.type },
                  )}
                  onClick={() => handleClickSelectItem(item.value)}
                >
                  {item.label}
                </div>
              ))}
            </div>
            {filters.type !== "gift-box" && (
              <>
                <div className="flex items-center justify-center col-span-2 lg:col-span-1">
                  {renderInputSearch("w-full")}
                </div>
                <div
                  className={cn(
                    "flex items-center justify-start text-black/70 dark:text-white/70",
                    // "bg-[#f8f8f8] dark:bg-[#0f0f0f] lg:!bg-transparent"
                  )}
                >
                  {total} {total === 1 ? `${lang["mp/result"]}` : `${lang["wallet/results"]}`}
                </div>
                {filters.type !== "characters" && (
                  <div className="flex items-center justify-start lg:col-span-3 gap-6">
                    {!isMobile ? (
                      <>
                        {filters.type === "equipment" && (
                          <>
                            {equipmentStatusOptions.map((item, index) => {
                              return (
                                <div key={`statusInUse ${index}`}>
                                  <CheckBox
                                    onClick={() => handleClickSelectStatus(item.value)}
                                    checked={filters.statusInUse === item.value}
                                    groupClassName={{
                                      checkClassName: "!bg-[#E42D25]",
                                    }}
                                  >
                                    {item.label}
                                  </CheckBox>
                                </div>
                              );
                            })}
                          </>
                        )}
                        {filters.type === "badge" && (
                          <>
                            {badgesStatusOptions.map((item, index) => {
                              return (
                                <div key={`statusInUse ${index}`}>
                                  <CheckBox
                                    onClick={() => handleClickSelectBadgeType(item.value)}
                                    checked={filters.badgeType === item.value}
                                    groupClassName={{
                                      checkClassName: "!bg-[#E42D25]",
                                    }}
                                  >
                                    {item.label}
                                  </CheckBox>
                                </div>
                              );
                            })}
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        {filters.type === "equipment" && (
                          <SelectBox
                            options={equipmentStatusOptions}
                            defaultValue={filters.statusInUse}
                            customClassName="lg:ml-4 lg:min-w-[150px] w-full"
                            onChange={handleClickSelectStatus}
                          />
                        )}
                        {filters.type === "badge" && (
                          <SelectBox
                            options={badgesStatusOptions}
                            defaultValue={filters.badgeType}
                            customClassName="lg:ml-4 lg:min-w-[150px] w-full"
                            onChange={handleClickSelectBadgeType}
                          />
                        )}
                      </>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        );
      }

      // case "my-wallet": {
      //     if (!account || !isConnected) return null;
      //     if (
      //         !transferFromCryptoWallet &&
      //         tabSelected !== "balance" &&
      //         tabSelected !== "manageSightnWallet"
      //     )
      //         return null;
      //     if (tabSelected === "history") return null;
      //     return (
      //         <div className="hidden lg:flex w-full pt-4 px-6 lg:!px-0 flex-row items-center justify-end">
      //             <SelectNetworkDropdown account={account} chainId={chainId} />
      //         </div>
      //     );
      // }
    }
  }, [
    filters.type,
    handleClickSelectItem,
    itemOptions,
    lang,
    renderInputSearch,
    route.query.tab,
    total,
    filters.statusInUse,
    filters.badgeType,
    handleClickSelectStatus,
    handleClickSelectBadgeType,
    equipmentStatusOptions,
    badgesStatusOptions,
    isMobile,
  ]);

  const renderSelectNetwork = useCallback(() => {
    if (route.query.tab === "my-wallet") {
      if (!account || !isConnected) return null;
      if (
        !transferFromCryptoWallet &&
        tabSelected !== "balance" &&
        tabSelected !== "manageSightnWallet"
      )
        return null;
      if (tabSelected === "history") return null;
      return (
        <div className="hidden lg:flex lg:!px-0 flex-row items-center justify-end">
          <SelectNetworkDropdown account={account} chainId={chainId} />
        </div>
      );
    }
  }, [account, isConnected, tabSelected, transferFromCryptoWallet, chainId, route.query.tab]);

  const renderTabs = useCallback(() => {
    return (
      <div className="flex justify-between border-b-[1px] dark:border-white/10 border-[#0000001A]">
        <div
          className={cn(
            "text-[#00000080] px-[20px] dark:text-white/50 bg-white dark:bg-[#232323] lg:!bg-transparent gap-[30px]",
            "flex flex-row items-center",
            "w-full lg:w-auto select-none",
          )}
        >
          {tabOptions.map((item, index) => renderTabOptionItem(item, index))}
        </div>
        {/* {renderSelectNetwork()} */}
      </div>
    );
  }, [renderTabOptionItem, tabOptions]);

  const renderDomain = useCallback(() => {
    switch (route.query.tab) {
      case "my-collection": {
        return (
          <div className="px-0 xs:px-6 !pb-6 lg:p-0 lg:h-fit">
            <MyCollection />
          </div>
        );
      }
      case "my-wallet": {
        return (
          <div className="lg:p-0 lg:h-screen">
            <MyWallet className="lg:pt-6" />
          </div>
        );
      }
      case "creator-rewards": {
        return (
          <div className="lg:p-0 lg:h-screen">
            {userProfile?.webtoonAuthor &&
              userProfile?.webtoonAuthor?.address === account &&
              isConnected && (
                <CreatorRewardsComponent
                  webtoonAuthor={userProfile?.webtoonAuthor}
                  className={cn("mt-3 lg:mt-6", { "!rounded-none": isMobile })}
                />
              )}
          </div>
        );
      }
      default:
        return (
          <div>
            <MyAccountPanel className={cn("mt-3 lg:mt-6", { "!rounded-none": isMobile })} />
            <ReferralLinkPanel className={cn("mt-3 lg:mt-6", { "!rounded-none": isMobile })} />
            <MyActivitiesPanel className={cn("mt-3 lg:mt-6", { "!rounded-none": isMobile })} />
          </div>
        );
    }
  }, [route.query.tab, isMobile, userProfile]);

  return (
    <div className="px-0 lg:px-[60px] xl:px-[120px] pt-0 lg:pt-[20px] lg:h-full">
      <div className={cn("flex flex-col items-stretch justify-start")}>
        {renderTabs()}
        {renderFilter()}
      </div>
      {renderDomain()}
    </div>
  );
};

export default MyProfileComponent;
