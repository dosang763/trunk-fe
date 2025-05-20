import classNames from "classnames";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { sidebarFilterActions } from "../../features/sidebarFilter/sidebarFilterSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { Button } from "../bases/Button";
import CheckBox from "../bases/CheckBox";
import InputRange from "./InputRange";
import { TEquipmentFilter } from "../../features/sidebarFilter/sidebarFilterSlice";
import { equipmentActions } from "../../features/marketplace/equipmentSlice";
import { removeEmptyProperties } from "../../utils/common";
import AppContext from "../../contexts/AppContext";

type Props = {
  onClickedFindButton: () => void;
};
export default function FilterEquipment({ onClickedFindButton }: Props): React.ReactElement {
  const dispatch = useAppDispatch();
  const { equipmentFilter } = useAppSelector((state) => state.sidebar);
  const [filter, setFilter] = useState<TEquipmentFilter>(equipmentFilter);
  const { lang } = useContext(AppContext).state;

  const slotOption = useMemo(
    () => [
      {
        label: lang["sb/hat"],
        value: "0",
      },
      {
        label: lang["sb/ring"],
        value: "3",
      },
      {
        label: lang["sb/medicine"],
        value: "2",
      },
      {
        label: lang["sb/glasses"],
        value: "1",
      },
    ],
    [lang],
  );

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

  const handleOnchangeValueMinLevel = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        minLevel: value,
      });
    },
    [filter],
  );
  const handleOnchangeValueMaxLevel = useCallback(
    (value: string) => {
      setFilter({
        ...filter,
        maxLevel: value,
      });
    },
    [filter],
  );

  const handleClickSlotOption = useCallback(
    (value: string) => {
      const arr = filter.slot as Array<string>;
      if (arr.includes(value)) {
        setFilter({
          ...filter,
          slot: arr.filter((item) => item !== value),
        });
      } else {
        setFilter({
          ...filter,
          slot: [...arr, value],
        });
      }
    },
    [filter],
  );

  const handleClickClearFilter = useCallback(() => {
    dispatch(equipmentActions.setDefaultState());
    dispatch(sidebarFilterActions.handleClearFilterEquipment());
    setFilter({
      minPrice: "",
      maxPrice: "",
      minLevel: "",
      maxLevel: "",
      slot: [],
    });
  }, [dispatch]);

  const handleClickConfirmFilterEquipment = useCallback(() => {
    onClickedFindButton();
    dispatch(equipmentActions.setDefaultState());
    dispatch(
      sidebarFilterActions.handleChangeValueFieldEquipment({
        ...filter,
      }),
    );
  }, [dispatch, filter, onClickedFindButton]);

  useEffect(() => {
    setFilter(equipmentFilter);
  }, [equipmentFilter]);

  const renderContent = useCallback((): React.ReactElement => {
    return (
      <div className="flex flex-col gap-[28px]">
        <div>
          <InputRange
            label={lang["sb/price"] as string}
            className="!mt-0"
            min={filter.minPrice}
            max={filter.maxPrice}
            handleChangeMin={handleOnchangeValueMinPrice}
            handleChangeMax={handleOnchangeValueMaxPrice}
            maxLength={20}
          />
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[1px]" />
        </div>
        <div>
          <InputRange
            label={lang["sb/level"] as string}
            className="mt-4"
            min={filter.minLevel}
            max={filter.maxLevel}
            handleChangeMin={handleOnchangeValueMinLevel}
            handleChangeMax={handleOnchangeValueMaxLevel}
            maxLength={4}
            integerOnly
          />
          <div className="border-t border-[#2C313D]/10 dark:border-white/10 mt-[1px]" />
        </div>
        <div>
          <div
            className={classNames(
              "text-caption-2",
              "dark:text-white/[87] text-black/70",
              "flex items-center",
            )}
          >
            {lang["sb/slot"]}
          </div>
          <div className="grid grid-cols-2">
            {slotOption.map((item, index) => {
              return (
                <div className="mt-4" key={index}>
                  <CheckBox
                    onClick={() => handleClickSlotOption(item.value)}
                    checked={filter.slot.includes(item.value)}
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
        <div className="flex flex-row -mx-[9px]">
          <div className="mx-[9px] w-[50%]">
            <Button
              size="sm"
              fullWidth
              className="contained-gray dark:bg-white/[.08] dark:text-white/60 rounded-[8px]"
              onClick={handleClickClearFilter}
              disabled={
                Object.keys(
                  removeEmptyProperties({
                    ...filter,
                    slot: filter.slot.toString(),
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
              onClick={handleClickConfirmFilterEquipment}
            >
              {lang["button/find"]}
            </Button>
          </div>
        </div>
      </div>
    );
  }, [
    lang,
    filter,
    handleOnchangeValueMinPrice,
    handleOnchangeValueMaxPrice,
    handleOnchangeValueMinLevel,
    handleOnchangeValueMaxLevel,
    slotOption,
    handleClickClearFilter,
    handleClickConfirmFilterEquipment,
    handleClickSlotOption,
  ]);

  return <>{renderContent()}</>;
}
