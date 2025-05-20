import { useAppSelector } from "./common";

export function useBlockNumber(chainId: number): number | undefined {
  return useAppSelector((state) => state.contract.blockNumber[chainId ?? -1]);
}
