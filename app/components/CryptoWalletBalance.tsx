import { useCallback, useContext, useEffect, useState } from "react";
import { useDisconnect } from "wagmi";
import NFT_BADGE_ABI from "../../docs/abi/NFTBadge";
import NFT_EQUIPMENT_ABI from "../../docs/abi/NFTEquipment";
import NFT_CHARACTER_ABI from "../../docs/abi/NTFCharacter";
import TMG_TOKEN_ABI from "../../docs/abi/TMGToken";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { DEFAULT_CHAIN_ID } from "../config/network";
import {
  NFT_BADGE_ADDRESS,
  NFT_CHARACTER_ADDRESS,
  NFT_EQUIPMENT_ADDRESS,
  TMG_ADDRESS,
} from "../constants/contractAddress";
import { WalletSelections } from "../constants/walletSelection";
import AppContext from "../contexts/AppContext";
import { accountSliceActions } from "../features/account/account";
import { contractActions } from "../features/contract/contractSlice";
import { modalSliceActions } from "../features/modal/modal";
import { walletActions } from "../features/profile/walletSlice";
import { getContract, getInternalContract } from "../functions/contract";
import { useAppDispatch } from "../hooks/common";
import { useBlockNumber } from "../hooks/useBlockNumber";
import { useDetectMobileDevice } from "../hooks/useDetectMobileDevice";
import { IWeb3ReactContext, useConnectWallet } from "../hooks/useWeb3Activity";
import { formatBalance, formatIntBalance } from "../utils/format";
import { wagmiReadContract } from "../utils/wagmiActions";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";
import { SGTIcon } from "./icons/SGTIcon";

type Props = {
  contextWeb3: IWeb3ReactContext;
};

const CryptoWalletProfile = ({ contextWeb3 }: Props) => {
  const { account, chainId, privateKey } = useConnectWallet();
  const { deactivate, library, isConnected } = contextWeb3;
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  const dispatch = useAppDispatch();
  const { disconnect } = useDisconnect();
  const isMobile = useDetectMobileDevice();

  const { lang } = useContext(AppContext).state;

  const [balancesOf, setBalancesOf] = useState({
    tokenTMG: "0",
    nftBadge: "0",
    nftCharacter: "0",
    nftEquipment: "0",
  });

  const latestBlock = useBlockNumber(chainId);

  const handleClickConnectWalletBtn = useCallback(() => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/select-wallet" }));
  }, [dispatch]);

  const handleClickWithdrawBtn = useCallback(() => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/withdraw-rewards" }));
  }, [dispatch]);

  const handleClickDisconnectBtn = useCallback(() => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.isConnected);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.currentAccount);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.wallet);
    dispatch(contractActions.handleActivate(false));
    dispatch(walletActions.handleSelectChainId(DEFAULT_CHAIN_ID));
    dispatch(accountSliceActions.changeAccount(""));
    deactivate();
    disconnect();
  }, [deactivate, dispatch, disconnect]);

  useEffect(() => {
    (async () => {
      try {
        if (!account) return;

        if (isMobile && walletSelected === WalletSelections.METAMASK) {
          const tmg = await wagmiReadContract({
            typeContract: "tmg",
            functionName: "balanceOf",
            chainId,
            args: [account],
          });
          const badge = await wagmiReadContract({
            typeContract: "badge",
            functionName: "balanceOf",
            chainId,
            args: [account],
          });
          const character = await wagmiReadContract({
            typeContract: "characters",
            functionName: "balanceOf",
            chainId,
            args: [account],
          });
          const equipment = await wagmiReadContract({
            typeContract: "equipment",
            functionName: "balanceOf",
            chainId,
            args: [account],
          });

          setBalancesOf({
            tokenTMG: formatBalance(tmg),
            nftBadge: formatBalance(badge, 0),
            nftCharacter: formatBalance(character, 0),
            nftEquipment: formatBalance(equipment, 0),
          });
        } else {
          let tmgContract;
          let badgeContract;
          let characterContract;
          let equipmentContract;

          if (walletSelected === WalletSelections.METAMASK) {
            tmgContract = getContract(
              TMG_ADDRESS[chainId] || "",
              TMG_TOKEN_ABI,
              library,
              privateKey ? privateKey : undefined,
            );
            badgeContract = getContract(
              NFT_BADGE_ADDRESS[chainId] || "",
              NFT_BADGE_ABI,
              library,
              privateKey ? privateKey : undefined,
            );
            characterContract = getContract(
              NFT_CHARACTER_ADDRESS[chainId] || "",
              NFT_CHARACTER_ABI,
              library,
              privateKey ? privateKey : undefined,
            );
            equipmentContract = getContract(
              NFT_EQUIPMENT_ADDRESS[chainId] || "",
              NFT_EQUIPMENT_ABI,
              library,
              privateKey ? privateKey : undefined,
            );
          } else if (walletSelected === WalletSelections.SIGHTNWALLET) {
            tmgContract = getInternalContract(
              TMG_ADDRESS[chainId] || "",
              TMG_TOKEN_ABI,
              chainId,
              privateKey,
            );
            badgeContract = getInternalContract(
              NFT_BADGE_ADDRESS[chainId] || "",
              NFT_BADGE_ABI,
              chainId,
              privateKey,
            );
            characterContract = getInternalContract(
              NFT_CHARACTER_ADDRESS[chainId] || "",
              NFT_CHARACTER_ABI,
              chainId,
              privateKey,
            );
            equipmentContract = getInternalContract(
              NFT_EQUIPMENT_ADDRESS[chainId] || "",
              NFT_EQUIPMENT_ABI,
              chainId,
              privateKey,
            );
          }

          const [tmg, badge, character, equipment] = await Promise.all([
            tmgContract?.balanceOf(account),
            badgeContract?.balanceOf(account),
            characterContract?.balanceOf(account),
            equipmentContract?.balanceOf(account),
          ]);

          setBalancesOf({
            tokenTMG: formatBalance(tmg),
            nftBadge: formatBalance(badge, 0),
            nftCharacter: formatBalance(character, 0),
            nftEquipment: formatBalance(equipment, 0),
          });
        }
      } catch (error) {
        return;
      }
    })();
  }, [account, chainId, library, latestBlock, walletSelected, privateKey]);

  return (
    <Panel
      isShadow={false}
      className="!rounded-none lg:!rounded-xl p-[20px] lg:py-6 lg:px-8 lg:h-[70vh]"
    >
      <div className="text-h6 font-semibold flex flex-col xl:flex-row gap-[15px] lg:items-start xl:items-center justify-between dark:text-white">
        {lang["wallet/crypto-wallet"]}
      </div>
      {account && isConnected ? (
        <>
          <div className="mt-[15px] lg:mt-5 border-[1px] flex flex-col gap-[15px] border-[#0000001A] rounded-[10px] p-[20px] dark:border-white/10">
            <div className="text-[#00000080] leading-[16px] dark:text-white/50">
              {lang["common/token"]}
            </div>
            <div className="flex flex-row items-center justify-between leading-[16px]">
              <div className="flex flex-row items-center text-base leading-[16px] font-semibold">
                <div className="w-5 h-5">
                  <SGTIcon />
                </div>
                <div className="text-black dark:text-white/90 ml-2">FLKZ</div>
              </div>
              <div className="font-semibold text/black dark:text-white">
                {formatIntBalance(balancesOf.tokenTMG)}
              </div>
            </div>
          </div>
          <div className="mt-[15px] lg:mt-5 border-[1px] flex flex-col gap-[15px] border-[#0000001A] rounded-[10px] p-[20px] dark:border-white/10">
            <div className="text-[#00000080] leading-[16px] dark:text-white/50">
              {lang["common/nft"]}
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center text-base leading-[16px]">
                <div className="text-black dark:text-white/90">{lang["nft/characters"]}</div>
              </div>
              <div className="font-semibold text/black dark:text-white leading-[16px]">
                {formatIntBalance(balancesOf.nftCharacter)}
              </div>
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center text-base leading-[16px]">
                <div className="text-black dark:text-white/90">{lang["nft/equipment"]}</div>
              </div>
              <div className="font-semibold text/black dark:text-white leading-[16px]">
                {formatIntBalance(balancesOf.nftEquipment)}
              </div>
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center text-base leading-[16px]">
                <div className="text-black dark:text-white/90">{lang["nft/badges"]}</div>
              </div>
              <div className="font-semibold text/black dark:text-white leading-[16px]">
                {formatIntBalance(balancesOf.nftBadge)}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[15px] justify-end mt-[15px] lg:mt-5">
            <Button
              className="contained-primary !text-base !leading-[22px] !rounded-[10px] !py-[8px] px-[14px] h-[40px]"
              onClick={handleClickWithdrawBtn}
            >
              {lang["button/withdraw-reward"]}
            </Button>
            <Button
              className="outlined-primary w-full !text-base !leading-[22px] rounded-[10px] h-[40px]"
              onClick={handleClickDisconnectBtn}
            >
              {lang["button/disconnect-wallet"]}
            </Button>
          </div>
        </>
      ) : (
        <div className="h-[285px] lg:h-[52px]">
          <div className="mt-[15px] text-h9 text-black/60 dark:text-white/70">
            {lang["wallet/note-wallet"]}
          </div>
          <Button
            className="block lg:hidden contained-primary rounded-[10px] mt-[10px] w-full"
            onClick={handleClickConnectWalletBtn}
          >
            <div className="flex flex-row justify-center items-center leading-[22px]">
              <span className="ml-2">{lang["button/connect-wallet"]}</span>
            </div>
          </Button>
        </div>
      )}
    </Panel>
  );
};

export default CryptoWalletProfile;
