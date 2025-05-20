import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  sidebarFilterActions,
  TBadgeFilter,
} from "../../features/sidebarFilter/sidebarFilterSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { Button } from "../bases/Button";
import InputRange from "./InputRange";
import { badgeActions } from "../../features/marketplace/badgeSlice";
import AppContext from "../../contexts/AppContext";

type Props = {
  onClickedFindButton: () => void;
};
export default function FilterBadge({ onClickedFindButton }: Props): React.ReactElement {
  const dispatch = useAppDispatch();
  const { badgeFilter } = useAppSelector((state) => state.sidebar);
  const [filter, setFilter] = useState<TBadgeFilter>(badgeFilter);
  const { lang } = useContext(AppContext).state;

  const handleOnchangeValueMinPriceBadge = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        minPrice: value,
      });
    },
    [filter],
  );

  const handleOnchangeValueMaxPriceBadge = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        maxPrice: value,
      });
    },
    [filter],
  );

  const handleClickClearFilter = useCallback(() => {
    dispatch(badgeActions.setDefaultState());
    dispatch(sidebarFilterActions.handleClearFilterBadge());
    setFilter({
      minPrice: "",
      maxPrice: "",
    });
  }, [dispatch]);

  const handleClickConfirmFilter = useCallback(() => {
    onClickedFindButton();
    dispatch(badgeActions.setDefaultState());
    dispatch(sidebarFilterActions.handleChangeValueFieldBadge({ ...filter }));
  }, [dispatch, filter, onClickedFindButton]);

  useEffect(() => {
    setFilter(badgeFilter);
  }, [badgeFilter]);

  const renderContent = useCallback((): React.ReactElement => {
    return (
      <div className="flex flex-col gap-[28px]">
        <div>
          <InputRange
            label="Price"
            className="!mt-0"
            min={filter.minPrice}
            max={filter.maxPrice}
            handleChangeMin={handleOnchangeValueMinPriceBadge}
            handleChangeMax={handleOnchangeValueMaxPriceBadge}
            maxLength={20}
          />
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[1px]" />
        </div>
        <div className="flex flex-row -mx-[9px]">
          <div className="mx-[9px] w-[50%]">
            <Button
              size="sm"
              fullWidth
              className="contained-gray dark:bg-white/[.08] dark:text-white/60 rounded-[8px]"
              onClick={handleClickClearFilter}
              disabled={filter.minPrice === "" && filter.maxPrice === ""}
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
    filter.minPrice,
    filter.maxPrice,
    handleOnchangeValueMinPriceBadge,
    handleOnchangeValueMaxPriceBadge,
    handleClickClearFilter,
    lang,
    handleClickConfirmFilter,
  ]);

  return <>{renderContent()}</>;
}
