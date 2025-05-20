import { BigNumber as BN } from "bignumber.js";
import { BigNumber, ethers } from "ethers";
import { parseUnits } from "ethers/lib/utils";

type TShortenAddress = {
  str: string;
  character?: string;
  start?: number;
  end?: number;
};

type TShortenString = {
  str: string;
  maxLength?: number;
  character?: string;
  isNumber?: boolean;
};

export const shortenAddress = ({ str, character, start, end }: TShortenAddress): string => {
  if (typeof str !== "string") return "";
  return (
    str.slice(0, start || 6) +
    `${character || "..."}` +
    str.slice(-(end || 4))
  ).toLowerCase();
};

export const formatIntBalance = (num?: string | number, decimal = 4, fillZero = 0) => {
  if (!num) return "0";
  let balanceSplit = String(num).split(".");

  balanceSplit[1] = balanceSplit.length > 1 ? balanceSplit[1].slice(0, decimal) : "0";
  num = new BN(`${balanceSplit[0]}.${balanceSplit[1]}`).toFixed();
  balanceSplit = String(num).split(".");

  if (balanceSplit.length === 1 || balanceSplit[1] === "0") {
    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: fillZero,
    });

    return formatter.format(Number(balanceSplit[0]) || 0);
  } else {
    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
    });
    return `${formatter.format(Number(balanceSplit[0]))}.${balanceSplit[1]}`;
  }
};

export const shortenString = ({ str, maxLength = 30, character, isNumber }: TShortenString) => {
  if (!str) return str;
  if (str.length > maxLength) {
    if (isNumber) {
      const replaceAll = str.replaceAll(",", "");
      let num = replaceAll.slice(0, maxLength);
      if (num.includes(".")) {
        num = replaceAll.slice(0, maxLength + 1);
      }
      return `${formatIntBalance(num)}${character || "..."}`;
    }
    return `${str.slice(0, maxLength)}${character || "..."}`;
  }
  return str;
};

export function toFixedDecimal(val: string | number, decimals = 18): string {
  val = String(val);
  const split = val.split(".");
  if (split.length > 1) {
    if (decimals) {
      return split[0] + "." + split[1].substr(0, decimals);
    } else {
      return split[0];
    }
  } else {
    return val;
  }
}

export const formatBalance = (
  value: ethers.BigNumberish | unknown,
  decimals = 18,
  maxFraction = 0,
) => {
  if (!value) return "0";
  let formatted = ethers.utils.formatUnits(
    Number(value) ? toFixedDecimal(new BN(value.toString()).toFixed(), 0) : BigNumber.from("0"),
    decimals,
  );
  formatted = new BN(formatted).toFixed();

  if (maxFraction > 0) {
    const split = formatted.split(".");
    if (split.length > 1) {
      return split[0] + "." + split[1].substr(0, maxFraction);
    }
  }
  return formatted;
};

export const parseBalance = (value: string, decimals = 18): BigNumber => {
  value = new BN(value || "0").isNaN() ? "0" : new BN(value || "0").toFixed();
  return parseUnits(value || "0", decimals);
};

export const parseToBigNumber = (value: string | number, decimals = 18) => {
  const isNaN = new BN(value).isNaN();
  return new BN(isNaN ? 0 : value).times(new BN(10).pow(decimals));
};

export const formatTimeCount = (sc: number, hourNotIncluded = false) => {
  const time = Math.floor(sc);
  const hours = Math.floor(time / 3600);
  const minute = Math.floor((time - hours * 3600) / 60);
  const second = time - hours * 3600 - minute * 60;
  return hourNotIncluded
    ? `${minute < 10 ? `0${minute}` : minute}:${second < 10 ? `0${second}` : second}`
    : `${hours < 10 ? `0${hours}` : hours}:${minute < 10 ? `0${minute}` : minute}:${
        second < 10 ? `0${second}` : second
      }`;
};

export const formatReadingTimeRequired = (sc: number, removeSCharacter = false) => {
  if (!sc) return "0 min 0 sec";
  const time = Math.floor(sc);
  // const hours = Math.floor(time / 3600);
  // const minute = Math.floor((time - hours * 3600) / 60);
  // const second = time - hours * 3600 - minute * 60;
  const minute = Math.floor(time / 60);
  const second = time - minute * 60;

  if (minute <= 1) {
    return `${minute} min ${`${second} ${removeSCharacter ? "sec" : "secs"}`}`;
  }
  // return `${minute < 10 ? `${minute} mins` : minute} ${`${second} secs`}`;
  return `${minute} mins ${second} ${removeSCharacter ? "sec" : "secs"}`;
};

export const formatWidth = (cur: number, total: number) => {
  if (!cur && !total) return 0;
  if (cur && !total) return 100;
  return (cur / total) * 100;
};

export const publicAddressFromPrivateAddress = (privateKey: string): string => {
  return ethers.utils.computeAddress(privateKey);
};
