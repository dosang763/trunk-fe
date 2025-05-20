import { TCharacter } from "./Marketplace";

export type TFeeMintCharacterOfOwnerQuery = {
  countFirst: number;
  countSecond: number;
};

export type TFeeMintType = {
  feeGTMint: number;
  feeRTMint: number;
};

export type TFeeMintCharacterReturn = {
  message: string;
  success: boolean;
  data: {
    feeGTMint: number;
    feeRTMint: number;
  };
};

export type TBreedCharacterReturn = {
  message: string;
  success: boolean;
  data: Partial<TCharacter>;
};

export type TFeeMintCharacterOfOwnerArgs = {
  idNftFirst: number;
  idNftSecond: number;
};
