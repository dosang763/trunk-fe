import { BigNumber, Contract } from "ethers";
import { useMemo, useState } from "react";
import ERC20_ABI from "../../docs/abi/erc20";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { WalletSelections } from "../constants/walletSelection";
import { getContract, getInternalContract } from "../functions/contract";
import { useAppSelector } from "./common";
import { IWeb3ReactContext, useConnectWallet } from "./useWeb3Activity";
import { useDetectMobileDevice } from "./useDetectMobileDevice";
import { wagmiReadContract } from "../utils/wagmiActions";

export function useTokenAllowance(
  context: IWeb3ReactContext,
  privatekey?: string | null,
  tokenAddress?: string,
  owner?: string | null,
  spender?: string,
  dependency?: unknown,
): BigNumber | undefined {
  let contract: Contract | null;
  const isMobile = useDetectMobileDevice();
  const [allowance, setAllowance] = useState<BigNumber | undefined>(undefined);
  const { selectedChain } = useAppSelector((state) => state.wallet);
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  const { chainId } = useConnectWallet();

  useMemo(() => {
    if (!tokenAddress) return setAllowance(undefined);
    if (!owner) return setAllowance(undefined);

    if (walletSelected === WalletSelections.METAMASK) {
      contract = getContract(
        tokenAddress,
        ERC20_ABI,
        context.library,
        context.account || undefined,
      );
    } else if (walletSelected === WalletSelections.SIGHTNWALLET) {
      contract = getInternalContract(tokenAddress, ERC20_ABI, selectedChain, privatekey);
    }

    if (tokenAddress) {
      if ((!isMobile || walletSelected === WalletSelections.SIGHTNWALLET) && contract) {
        contract
          .allowance(owner, spender)
          .then((allowance: BigNumber) => {
            setAllowance(allowance);
          })
          .catch((err: unknown) => {
            // eslint-disable-next-line no-console
            console.error(err);
          });
      } else {
        wagmiReadContract({
          typeContract: "tmg",
          functionName: "allowance",
          chainId: chainId,
          args: [owner, spender],
        }).then((allowance) => {
          setAllowance(BigNumber.from(allowance));
        });
      }
    } else {
      setAllowance(undefined);
    }
  }, [
    tokenAddress,
    context?.library,
    context?.account,
    owner,
    spender,
    dependency,
    walletSelected,
  ]);

  return allowance;
}
