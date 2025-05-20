import { TCharacter } from "./Marketplace";

export type TEnhanceCharacterReturn = {
  type: string;
  message: Array<string>;
  data: Partial<TCharacter>;
};
export type TEnhanceCharacterArgs = {
  nfts: Array<number>;
};
