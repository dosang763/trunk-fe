import classNames from "classnames";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { accessibilityActions } from "../../features/accessibility/accessibilitySlice";
import { sidebarFilterActions } from "../../features/sidebarFilter/sidebarFilterSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { Button } from "../bases/Button";
import CheckBox from "../bases/CheckBox";
import { ArrowLeftIcon } from "../icons/ArrowLeftIcon";
import { SortDescIcon } from "../icons/SortDescIcon";
import FilterBadge from "./FilterBadge";
import FilterEquipment from "./FilterEquipment";
import InputRange from "./InputRange";
import { TCharacterFilter } from "../../features/sidebarFilter/sidebarFilterSlice";
import { characterActions } from "../../features/marketplace/characterSlice";
import { removeEmptyProperties } from "../../utils/common";
import { Input } from "../bases/Input";
import SelectBox from "../bases/SelectBox";
import CloseIcon from "../icons/CloseIcon";
import AppContext from "../../contexts/AppContext";

type RarityOption = {
  label: string;
  value: string;
};

type TokenOption = {
  label: string;
  value: string;
};

const tokenEarningOptions: Array<TokenOption> = [
  {
    label: "Select Token",
    value: "",
  },
  {
    label: "EP",
    value: "0",
  },
  {
    label: "FLKZ",
    value: "1",
  },
];

const INTEGER_REGEX = /^\d{0,4}$/;

type Props = {
  type?: "mobile" | "desktop";
};
export default function Sidebar({ type = "desktop" }: Props): React.ReactElement {
  const marketplaceState = useAppSelector((state) => state.marketplace);
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const { characterFilter } = useAppSelector((state) => state.sidebar);
  const dispatch = useAppDispatch();
  const [filter, setFilter] = useState<TCharacterFilter>(characterFilter);
  const { lang } = useContext(AppContext).state;

  const rarityOptions: Array<RarityOption> = useMemo(
    () => [
      {
        label: lang["sb/common"] || "",
        value: "0",
      },
      {
        label: lang["sb/rare"] || "",
        value: "1",
      },
      {
        label: lang["sb/epic"] || "",
        value: "2",
      },
      {
        label: lang["sb/heroic"] || "",
        value: "3",
      },
      {
        label: lang["sb/legendary"] || "",
        value: "4",
      },
    ],
    [lang],
  );

  const handleOnClicked = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  }, []);

  const handleOnCloseBtnClicked = useCallback(() => {
    if (type === "mobile") {
      return dispatch(
        accessibilityActions.toggleMobileSidebar(!accessibilityState.bMobileSidebarOn),
      );
    }
    dispatch(accessibilityActions.toggleSidebar(!accessibilityState.bSidebarOn));
  }, [accessibilityState.bMobileSidebarOn, accessibilityState.bSidebarOn, dispatch, type]);

  const handleOnchangeValueMinPrice = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        minPrice: value,
      });
    },
    [filter],
  );

  const handleOnchangeValueMaxPrice = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        maxPrice: value,
      });
    },
    [filter],
  );

  const handleOnchangeValueMinAvgEarning = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        minAverageEarning: value,
      });
    },
    [filter],
  );
  const handleOnchangeValueMaxAvgEarning = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        maxAverageEarning: value,
      });
    },
    [filter],
  );

  const handleOnchangeValueMintCount = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      if (INTEGER_REGEX.test(value)) {
        setFilter({
          ...filter,
          mintCount: value,
        });
      }
    },
    [filter],
  );

  const handleClickRarityOption = useCallback(
    (value: string) => {
      const arr = filter.rarity as Array<string>;
      if (arr.includes(value)) {
        setFilter({
          ...filter,
          rarity: arr.filter((item) => item !== value),
        });
      } else {
        setFilter({
          ...filter,
          rarity: [...arr, value],
        });
      }
    },
    [filter],
  );

  const handleChangeTokenEarning = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        tokenEarning: value,
      });
    },
    [filter],
  );

  const handleClickClearFilter = useCallback(() => {
    dispatch(characterActions.setDefaultState());
    dispatch(sidebarFilterActions.handleClearFilter());
    setFilter({
      minPrice: "",
      maxPrice: "",
      minAverageEarning: "",
      maxAverageEarning: "",
      rarity: [],
      mintCount: "",
      tokenEarning: "",
    });
  }, [dispatch]);

  const handleClickFindButton = useCallback(() => {
    if (type === "mobile") {
      dispatch(accessibilityActions.toggleMobileSidebar(!accessibilityState.bMobileSidebarOn));
    }
  }, [accessibilityState.bMobileSidebarOn, dispatch, type]);

  const handleClickConfirmFilter = useCallback(() => {
    handleClickFindButton();
    dispatch(characterActions.setDefaultState());
    dispatch(
      sidebarFilterActions.handleChangeValueField({
        ...filter,
      }),
    );
  }, [dispatch, filter, handleClickFindButton]);

  useEffect(() => {
    setFilter(characterFilter);
  }, [characterFilter]);

  const renderHeader = useCallback(() => {
    return (
      <div>
        <div className={classNames("flex flex-row items-center mb-[28px] lg:mb-0")}>
          <div className="w-[26px] h-[20px] lg:hidden" onClick={handleOnCloseBtnClicked}>
            <SortDescIcon />
          </div>
          <div
            className={classNames(
              "ml-[10px] text-[25px] leading-[25px] font-semibold",
              "text-[#010101] dark:text-white/[87] lg:hidden",
              {
                hidden: !accessibilityState.bSidebarOn,
              },
            )}
          >
            {lang["sb/filter"]}
          </div>
          <div
            className={classNames("absolute right-8 lg:hidden")}
            onClick={handleOnCloseBtnClicked}
          >
            <div className="w-[18px] h-[18px] grow-0 shrink-0">
              <CloseIcon />
            </div>
          </div>
          <div
            className={classNames(
              "hidden",
              "bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.1)] rounded-[50%] w-7 h-7 flex items-center justify-center",
              "absolute right-[-14px]",
              "transition-transform duration-200 cursor-pointer",
              {
                "rotate-180": !accessibilityState.bSidebarOn,
              },
            )}
            onClick={handleOnCloseBtnClicked}
          >
            <ArrowLeftIcon className="fill-[#D72E33]" />
          </div>
        </div>
      </div>
    );
  }, [accessibilityState.bSidebarOn, handleOnCloseBtnClicked, lang]);

  const renderCharacterItemFilter = useCallback(() => {
    return (
      <div className="flex flex-col gap-[28px]">
        <div>
          <InputRange
            label={lang["sb/price"] as string}
            min={filter.minPrice}
            max={filter.maxPrice}
            className="!mt-0"
            handleChangeMin={handleOnchangeValueMinPrice}
            handleChangeMax={handleOnchangeValueMaxPrice}
            maxLength={20}
          />
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[2px]" />
        </div>
        <div>
          <InputRange
            label={lang["sb/average-earning"] as string}
            className="!mt-0"
            min={filter.minAverageEarning}
            max={filter.maxAverageEarning}
            handleChangeMin={handleOnchangeValueMinAvgEarning}
            handleChangeMax={handleOnchangeValueMaxAvgEarning}
            maxLength={20}
            additionalFilter={
              <SelectBox
                options={tokenEarningOptions}
                defaultValue={filter.tokenEarning}
                customClassName="py-[12px]"
                onChange={(value) => handleChangeTokenEarning(value as string)}
                textClassName="text-[16px] leading-[16px] text-black font-normal"
                optionsClass="text-[14px] text-black font-normal"
              />
            }
          />
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[2px]" />
        </div>
        <div>
          <div
            className={classNames(
              "text-caption-2",
              "dark:text-white/[87] text-black/70",
              "flex items-center",
            )}
          >
            {lang["sb/rarity"]}
          </div>
          <div className="grid grid-cols-2">
            {rarityOptions.map((item, index) => {
              return (
                <div className="mt-4" key={index}>
                  <CheckBox
                    onClick={() => handleClickRarityOption(item.value)}
                    checked={filter.rarity.includes(item.value)}
                    groupClassName={{ checkClassName: "bg-[#E42D25]" }}
                  >
                    {item.label}
                  </CheckBox>
                </div>
              );
            })}
          </div>
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[22px]" />
        </div>
        <div>
          <div
            className={classNames(
              "text-caption-2",
              "dark:text-white/[87] text-black/70",
              "flex items-center",
            )}
          >
            {lang["sb/mint-count"]}
          </div>
          <Input
            placeholder={lang["sb/enter-a-number"]}
            className="mt-[15px] w-full"
            value={filter.mintCount}
            onChange={handleOnchangeValueMintCount}
          />
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[22px]" />
        </div>
        <div className="flex flex-row -mx-[9px] pb-[11px]">
          <div className="mx-[9px] w-[50%]">
            <Button
              size="sm"
              fullWidth
              className="contained-gray dark:bg-white/[.08] dark:text-white/60 dark:border-[#4E5156] dark:border-[2px] rounded-[8px]"
              onClick={handleClickClearFilter}
              disabled={
                Object.keys(
                  removeEmptyProperties({
                    ...filter,
                    rarity: filter.rarity.toString(),
                  }),
                ).length === 0
              }
            >
              {lang["button/clear"]}
            </Button>
          </div>
          <div className="mx-[9px] w-[50%]">
            <Button
              size="sm"
              fullWidth
              className="btn-primary dark:btn-primary rounded-[8px]"
              onClick={handleClickConfirmFilter}
            >
              {lang["button/find"]}
            </Button>
          </div>
        </div>
      </div>
    );
  }, [
    filter,
    handleChangeTokenEarning,
    handleClickClearFilter,
    handleClickConfirmFilter,
    handleClickRarityOption,
    handleOnchangeValueMaxAvgEarning,
    handleOnchangeValueMaxPrice,
    handleOnchangeValueMinAvgEarning,
    handleOnchangeValueMinPrice,
    handleOnchangeValueMintCount,
    lang,
    rarityOptions,
  ]);

  const renderItemFilter = useCallback(() => {
    switch (marketplaceState.filter.item) {
      case "character": {
        return renderCharacterItemFilter();
      }
      case "badge": {
        return <FilterBadge onClickedFindButton={handleClickFindButton} />;
      }
      case "equipment": {
        return <FilterEquipment onClickedFindButton={handleClickFindButton} />;
      }
    }
  }, [handleClickFindButton, marketplaceState.filter.item, renderCharacterItemFilter]);
  return (
    <div
      className={classNames(
        "fixed lg:static lg:rounded-[15px] top-0 lg:top-[165px] left-0 pt-[35px] pb-[30px] px-[35px] xl:px-[30px] h-screen lg:h-fit z-50 lg:z-[1] overscroll-contain",
        "transition-colors",
        type === "desktop" &&
          (accessibilityState.bSidebarOn
            ? "lg:w-[325px] w-full"
            : "lg:block lg:w-fit hidden lg:!p-0"),
        type === "mobile" && (accessibilityState.bMobileSidebarOn ? "w-full" : "hidden "),
        "bg-sidebar-light text-black/70",
        "dark:bg-header-dark dark:text-white",
      )}
      onClick={handleOnClicked}
    >
      {renderHeader()}
      {type === "desktop" && accessibilityState.bSidebarOn && renderItemFilter()}
      {type === "mobile" && accessibilityState.bMobileSidebarOn && renderItemFilter()}
    </div>
  );
}
