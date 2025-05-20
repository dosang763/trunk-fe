import { ContractReceipt } from "ethers";
import { useCallback, useEffect, useMemo, useState } from "react";
import { NETWORK_SCAN, SUPPORTED_NETWORKS } from "../../config/network";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { useBlockNumber } from "../../hooks/useBlockNumber";
import useDebounce from "../../hooks/useDebounce";
import useIsWindowVisible from "../../hooks/useIsWindowVisible";
import { useConnectWallet } from "../../hooks/useWeb3Activity";
import { nftActions } from "../marketplace/nftSlice";
import { walletActions } from "../profile/walletSlice";
import { toastMessageActions } from "../toastMessage/toastMessageSlice";
import { removeTransaction, updateBlockNumber } from "./contractSlice";
import { useDetectMobileDevice } from "../../hooks/useDetectMobileDevice";
import { fetchBlockNumber, watchBlockNumber, waitForTransaction } from "@wagmi/core";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { WalletSelections } from "../../constants/walletSelection";

export function BlockNumberUpdater(): null {
  const { library, chainId } = useConnectWallet();

  const dispatch = useAppDispatch();
  const windowVisible = useIsWindowVisible();
  const isMobile = useDetectMobileDevice();

  const [state, setState] = useState<{
    chainId: number | undefined;
    blockNumber: number | null;
  }>({
    chainId,
    blockNumber: null,
  });

  const walletStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  const blockNumberCallback = useCallback(
    (blockNumber: number) => {
      setState((state) => {
        if (chainId === state.chainId) {
          if (typeof state.blockNumber !== "number") return { chainId, blockNumber };
          return {
            chainId,
            blockNumber: Math.max(blockNumber, state.blockNumber),
          };
        }
        return state;
      });
    },
    [chainId, setState]
  );

  // attach/detach listeners
  useEffect(() => {
    if (!isMobile || walletStorage === WalletSelections.SIGHTNWALLET) {
      if (!library || !chainId || !windowVisible) return undefined;

      setState({ chainId, blockNumber: null });

      library
        .getBlockNumber()
        .then(blockNumberCallback)
        .catch((error: Error) =>
          // eslint-disable-next-line no-console
          console.error(`Failed to get block number for chainId: ${chainId}`, error)
        );

      library.on("block", blockNumberCallback);
      return () => {
        library.removeListener("block", blockNumberCallback);
      };
    } else {
      (async () => {
        if (!chainId) return undefined;
        setState({ chainId, blockNumber: null });
        const blockNumber = await fetchBlockNumber();
        if (!blockNumber) {
          // eslint-disable-next-line no-console
          console.error(`Failed to get block number for chainId: ${chainId}`);
          return;
        }
        blockNumberCallback(Number(blockNumber));
        watchBlockNumber({ chainId, listen: true }, (blockNumber) =>
          blockNumberCallback(Number(blockNumber))
        );
      })();
    }
  }, [dispatch, chainId, library, blockNumberCallback, windowVisible, walletStorage]);

  const debouncedState = useDebounce(state, 100);

  useEffect(() => {
    if (!debouncedState.chainId || !debouncedState.blockNumber || !windowVisible) return;
    dispatch(
      updateBlockNumber({
        chainId: debouncedState.chainId,
        blockNumber: debouncedState.blockNumber,
      })
    );
  }, [windowVisible, dispatch, debouncedState.blockNumber, debouncedState.chainId]);

  return null;
}

export function shouldCheck(
  lastBlockNumber: number,
  tx: { addedTime: number; receipt?: unknown }
): boolean {
  const blocksSinceCheck = lastBlockNumber;
  if (blocksSinceCheck < 1) return false;
  const minutesPending = (new Date().getTime() - tx.addedTime) / 1000 / 60;
  if (minutesPending > 60) {
    // every 10 blocks if pending for longer than an hour
    return blocksSinceCheck > 9;
  } else if (minutesPending > 5) {
    // every 3 blocks if pending more than 5 minutes
    return blocksSinceCheck > 2;
  } else {
    // otherwise every block
    return true;
  }
}

export default function TransactionUpdater(): null {
  const { chainId, library } = useConnectWallet();

  const lastBlockNumber = useBlockNumber(chainId);
  const dispatch = useAppDispatch();
  const state = useAppSelector((state) => state.contract);
  const isMobile = useDetectMobileDevice();

  const walletStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  const transactions = useMemo(() => {
    return chainId ? state.transactions[chainId] ?? {} : {};
  }, [chainId, state]);

  useEffect(() => {
    if (!isMobile || walletStorage === WalletSelections.SIGHTNWALLET) {
      if (!chainId || !library || !lastBlockNumber) return;

      Object.keys(transactions)
        .filter((hash) => shouldCheck(lastBlockNumber, transactions[hash]))
        .forEach((hash) => {
          library
            .getTransactionReceipt(hash)
            .then((receipt: ContractReceipt) => {
              if (receipt) {
                if (receipt.status === 1) {
                  dispatch(
                    toastMessageActions.addToastMessage({
                      type: "success",
                      title: "Transaction Successful",
                      description: `View on ${NETWORK_SCAN[chainId]}: `,
                      transaction: {
                        hash: receipt.transactionHash as string,
                        href: `${SUPPORTED_NETWORKS[chainId].blockExplorerUrls[0]}/tx/${receipt?.transactionHash}`,
                      },
                    })
                  );
                }
                if (!transactions[hash]) return;
                if (transactions[hash].action === "transfer-nft") {
                  dispatch(walletActions.clearTransferNftState());
                  dispatch(walletActions.setTransferNftFilters({ page: 1 }));
                  dispatch(nftActions.setTimeStamp());
                }
                dispatch(
                  removeTransaction({
                    chainId,
                    hash: receipt.transactionHash,
                  })
                );
              }
            })
            .catch((error: Error) => {
              // eslint-disable-next-line no-console
              console.error(`failed to check transaction hash: ${hash}`, error);
            });
        });
    } else {
      if (!lastBlockNumber) return;
      Object.keys(transactions)
        .filter((hash) => shouldCheck(lastBlockNumber, transactions[hash]))
        .forEach((hash) => {
          if (!transactions[hash]) return;
          waitForTransaction({
            hash: `0x${hash.slice(2)}`,
          }).then((receipt) => {
            if (receipt && receipt.status === "success") {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "success",
                  title: "Transaction Successful",
                  description: `View on ${NETWORK_SCAN[chainId]}: `,
                  transaction: {
                    hash: receipt.transactionHash as string,
                    href: `${SUPPORTED_NETWORKS[chainId].blockExplorerUrls[0]}/tx/${receipt?.transactionHash}`,
                  },
                })
              );
            }
            if (transactions[hash].action === "transfer-nft") {
              dispatch(walletActions.clearTransferNftState());
              dispatch(walletActions.setTransferNftFilters({ page: 1 }));
              dispatch(nftActions.setTimeStamp());
            }
            dispatch(
              removeTransaction({
                chainId,
                hash: receipt.transactionHash,
              })
            );
          });
        });
    }
  }, [chainId, library, transactions, lastBlockNumber, dispatch, walletStorage]);

  return null;
}
