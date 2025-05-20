import cn from "classnames";
import React, { useCallback, useContext } from "react";
import { marketplaceActions } from "../features/marketplace/marketplaceSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import SelectBox from "./bases/SelectBox";
import { SearchBar } from "./commons/SearchBar";
import { badgeActions } from "../features/marketplace/badgeSlice";
import { characterActions } from "../features/marketplace/characterSlice";
import { equipmentActions } from "../features/marketplace/equipmentSlice";
import { Button } from "./bases/Button";
import { SortDescIcon } from "./icons/SortDescIcon";
import { accessibilityActions } from "../features/accessibility/accessibilitySlice";
import AppContext from "../contexts/AppContext";
import classNames from "classnames";
import ArrowSliderIcon from "./icons/ArrowSliderIcon";

const FilterMarket = () => {
  const dispatch = useAppDispatch();
  const marketplaceState = useAppSelector((state) => state.marketplace);
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const { lang } = useContext(AppContext).state;

  const itemOptions = [
    {
      label: lang["nft/characters"] || "",
      value: "character",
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

  const directionOptions = [
    {
      label: lang["mp/lowest-to-highest"] || "",
      value: "ASC",
    },
    {
      label: lang["mp/highest-to-lowest"] || "",
      value: "DESC",
    },
  ];

  const directionOptionsMobile = [
    {
      label: lang["mp/lowest"] || "",
      value: "ASC",
    },
    {
      label: lang["mp/highest"] || "",
      value: "DESC",
    },
  ];

  const handleClickSelectItem = useCallback(
    (value: string | number) => {
      dispatch(
        marketplaceActions.handleOnChangeFilter({
          fieldName: "item",
          value: value as string,
        }),
      );
    },
    [dispatch],
  );

  const handleClickSelectDirection = useCallback(
    (value: string | number) => {
      dispatch(badgeActions.setDefaultState());
      dispatch(characterActions.setDefaultState());
      dispatch(equipmentActions.setDefaultState());
      dispatch(
        marketplaceActions.handleOnChangeFilter({
          fieldName: "direction",
          value: value as string,
        }),
      );
    },
    [dispatch],
  );

  const handleOnFilterBtnClicked = useCallback(() => {
    dispatch(accessibilityActions.toggleMobileSidebar());
  }, [dispatch]);

  const handleOnCloseBtnClicked = useCallback(() => {
    dispatch(accessibilityActions.toggleSidebar(!accessibilityState.bSidebarOn));
  }, [accessibilityState.bSidebarOn, dispatch]);

  return (
    <div
      className={cn(
        "xl:pr-[137px] xl:pl-[127px] lg:px-[32px] xl:px-[90px]",
        "sticky top-header left-0 z-10 dark:bg-[#0f0f0f] lg:flex lg:pt-[30px] lg:pb-[35px] bg-[#eeeeee] lg:gap-[15px] xl:gap-[30px]",
      )}
    >
      <div
        className="hidden lg:flex lg:gap-[5px] items-center bg-black/5 text-black dark:text-white dark:bg-white/10 rounded-[10px] p-[12px] h-[40px] text-[16px] leading-[16px] cursor-pointer"
        onClick={handleOnCloseBtnClicked}
      >
        {accessibilityState.bSidebarOn ? (
          <ArrowSliderIcon className="fill-black dark:fill-white rotate-180 w-[16px] h-[16px]" />
        ) : (
          <SortDescIcon className="w-[20px] h-[16px] fill-black dark:fill-white" />
        )}
        {lang["sb/filter"]}
      </div>
      <div className="py-[25px] px-[20px] lg:p-0 bg-white lg:bg-transparent dark:bg-[#0F0F0F]">
        <div className="flex w-full gap-[10px] justify-center lg:justify-normal text-[14px] leading-[14px] lg:text-[16px] lg:leading-[16px] mb-[25px] lg:mb-0">
          {itemOptions.map((tab) => (
            <div
              className={classNames(
                "py-[13px] px-[18.5px] bg-[#0000000D] min-w-[105px] text-black dark:text-white dark:bg-white/10 rounded-[10px] text-center cursor-pointer",
                marketplaceState.filter.item === tab.value && "!bg-[#E42D25] !text-white",
              )}
              onClick={() => handleClickSelectItem(tab.value)}
              key={tab.value}
            >
              {tab.label}
            </div>
          ))}
        </div>
        <div className="flex items-center mb-[10px] lg:hidden justify-between">
          <SearchBar
            className="w-[87%] sm:w-[90%]"
            searchBy={marketplaceState.filter.item}
            showSuggestion
            customClassForInput="leading-[16px]"
          />
          <Button
            className="bg-black/5 dark:bg-white/10 rounded-lg ml-[10px] w-[40px] h-[40px] !p-0"
            onClick={handleOnFilterBtnClicked}
          >
            <SortDescIcon className="fill-black dark:fill-white w-6 h-6" />
          </Button>
        </div>
      </div>
      <div className="flex flex-row items-center justify-between lg:flex-row-reverse lg:h-fit bg-[#F2F2F2] dark:bg-[#0F0F0F] p-[20px] pb-[10px] lg:p-0 lg:w-full">
        <div className="text-[16px] leading-[16px] text-black/70 dark:text-white/70">
          {marketplaceState.total} &nbsp;
          {Number(marketplaceState.total) === 1
            ? `${lang["wallet/result"]}`
            : `${lang["wallet/results"]}`}
        </div>
        <div className={cn("flex flex-row items-center gap-2")}>
          <SearchBar
            className="w-[225px] xl:max-w-[403px] xl:w-full hidden lg:block"
            searchBy={marketplaceState.filter.item}
            showSuggestion
          />
          {/* <SelectBox
                        options={itemOptions}
                        defaultValue={marketplaceState.filter.item}
                        customClassName="lg:min-w-[180px] min-w-[130px]"
                        onChange={handleClickSelectItem}
                    /> */}
          {/* <div className="hidden lg:block">
                        <SelectBox
                            options={directionOptions}
                            defaultValue={marketplaceState.filter.direction}
                            customClassName="min-w-[130px]"
                            onChange={handleClickSelectDirection}
                        />
                    </div> */}
          <div>
            <SelectBox
              options={directionOptions}
              defaultValue={marketplaceState.filter.direction}
              onChange={handleClickSelectDirection}
              textClassName="leading-[22px] whitespace-nowrap"
              customClassName="bg-white dark:bg-[#232323] w-[177px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterMarket;
