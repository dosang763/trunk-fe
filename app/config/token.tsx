import { ReactElement } from "react";
import { SGTIcon } from "../components/icons/SGTIcon";
import { SRTIcon } from "../components/icons/SRTIcon";
import { TokenId } from "../constants/token";

export const DEFAULT_TOKEN: string = process.env.NEXT_PUBLIC_DEFAULT_TOKEN || "";

export const APPLICATION_TOKEN: Record<
  string,
  {
    label: string;
    value: string;
    tokenId: string;
    icon: ReactElement;
  }
> = {
  [TokenId.SRT]: {
    label: "EP",
    value: TokenId.SRT,
    tokenId: TokenId.SRT,
    icon: <SRTIcon />,
  },
  [TokenId.SGT]: {
    label: "FLKZ",
    value: TokenId.SGT,
    tokenId: TokenId.SGT,
    icon: <SGTIcon />,
  },
};
