import BigNumber from "bignumber.js";
import classNames from "classnames";
import React, { useContext } from "react";
import AppContext from "../../contexts/AppContext";
import { InputAmount } from "../bases/InputAmount";

type Props = {
  label: string;
  min?: string;
  max?: string;
  handleChangeMin?: (val: string) => void;
  handleChangeMax?: (val: string) => void;
  className?: string;
  maxLength?: number;
  integerOnly?: boolean;
  additionalFilter?: React.ReactNode;
};

const InputRange = ({
  label,
  min,
  max,
  handleChangeMax,
  handleChangeMin,
  className,
  maxLength,
  integerOnly,
  additionalFilter,
}: Props) => {
  const { lang } = useContext(AppContext).state;
  return (
    <div className={classNames("mt-2", className)}>
      <div
        className={classNames(
          "text-caption-2",
          "dark:text-[#FFFFFFE5] text-black",
          "flex items-center",
        )}
      >
        {/* <div className={classNames("w-[5px] h-[10px] bg-main mr-[6px]")} /> */}

        <div className="whitespace-nowrap mr-3">{label}</div>
      </div>
      <div className="mt-[15px] lg:mt-[10px]">{additionalFilter}</div>
      <div className="flex flex-row items-center justify-between mt-[15px]">
        <InputAmount
          className="w-[45%]"
          value={min}
          placeholder={lang["sb/min"]}
          onValueChange={({ value }: { value: string }) =>
            handleChangeMin && handleChangeMin(value)
          }
          isAllowed={({ value }) => {
            if (!maxLength) return true;
            return value.length <= maxLength;
          }}
          thousandSeparator=","
          thousandsGroupStyle="thousand"
          decimalScale={integerOnly ? 0 : undefined}
        />
        <div className="px-3 text-h9 text-black/70 dark:text-white/70">{lang["sb/to"]}</div>
        <InputAmount
          className="w-[45%]"
          value={max}
          placeholder={lang["sb/max"]}
          onValueChange={({ value }: { value: string }) =>
            handleChangeMax && handleChangeMax(value)
          }
          isAllowed={({ value }) => {
            if (!maxLength) return true;
            return value.length <= maxLength;
          }}
          thousandSeparator=","
          thousandsGroupStyle="thousand"
          decimalScale={integerOnly ? 0 : undefined}
        />
      </div>
      <div className="h-4 text-xs mt-1 text-main">
        {min && max && new BigNumber(min).gt(max) && `${lang["validate/minimum-must"]}`}
      </div>
    </div>
  );
};

export default InputRange;
