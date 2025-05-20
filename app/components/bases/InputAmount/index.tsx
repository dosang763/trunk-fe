import React from "react";
import NumberFormat, { NumberFormatProps } from "react-number-format";
import { Input } from "../Input";
// import { NumberFormatProps } from "./InputAmount";

interface InputAmountProps extends Omit<NumberFormatProps, "endAdornment"> {
  endAdornment?: React.ReactNode;
  classNameContainer?: string;
}

export function InputAmount({
  decimalScale = 4, // Default USDT
  ...props
}: InputAmountProps) {
  return (
    <NumberFormat
      customInput={Input}
      thousandsGroupStyle="thousand"
      decimalSeparator="."
      displayType="input"
      type="text"
      allowNegative={false}
      decimalScale={decimalScale}
      {...props}
    />
  );
}
