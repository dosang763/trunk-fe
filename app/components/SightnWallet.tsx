import { formatEther } from "ethers/lib/utils";
import Image from "next/image";
import { useCallback, useContext, useEffect, useState } from "react";
import { TListWalletAddressOption } from "../classes/SightnWallet";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { NETWORK_SCAN, SUPPORTED_NETWORKS } from "../config/network";
import { ChainId } from "../constants/chains";
import AppContext from "../contexts/AppContext";
import { accountSliceActions } from "../features/account/account";
import { modalSliceActions } from "../features/modal/modal";
import { walletActions } from "../features/profile/walletSlice";
import { IEncrypt, decrypt, encrypt } from "../functions/sightnWallet";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useBlockNumber } from "../hooks/useBlockNumber";
import { useTMGInternalContract } from "../hooks/useContract";
import { IWeb3ReactContext, useConnectWallet } from "../hooks/useWeb3Activity";
import { formatBalance, formatIntBalance, shortenAddress } from "../utils/format";
import { Button } from "./bases/Button";
import SelectBox from "./bases/SelectBox";
import Panel from "./commons/Panel";
import LoadingIcon from "./icons/LoadingIcon";

type Props = {
  contextWeb3: IWeb3ReactContext;
  chainId: number;
};

const SightnWallet = ({ contextWeb3, chainId }: Props) => {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const { account: accountWallet, library, privateKey } = useConnectWallet();
  const { transactionStatus } = useAppSelector((state) => state.wallet);

  const contractTMG = useTMGInternalContract(chainId, privateKey);
  const latestBlock = useBlockNumber(chainId);

  const [listAddressOption, setListAddressOption] = useState<TListWalletAddressOption>([]);
  const [network, setNetwork] = useState(ChainId.GÖRLI);
  const [account, setAccount] = useState<string>("");
  const [networkScan, setNetworkScan] = useState<string>(
    `${NETWORK_SCAN[chainId]}${accountWallet}`,
  );
  const [balance, setBalance] = useState<string>("");
  const [balanceSGT, setBalanceSGT] = useState<string>("");
  const [isCreating, setIsCreating] = useState<boolean>(false);

  const getDataLocal = useCallback(() => {
    const listAccount = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountStorage);
    if (listAccount) {
      const listAccountConvert = JSON.parse(listAccount);
      const listArrAccount = listAccountConvert.map((ele: IEncrypt) => {
        const decodeEle = decrypt(ele);
        return {
          label: shortenAddress({ str: decodeEle.address, start: 10 }),
          value: decodeEle.address,
          keyAccount: decodeEle.privateKey,
        };
      });
      setListAddressOption(listArrAccount);
      setAccount(accountWallet ? accountWallet : listArrAccount[0].value);
    }
  }, [accountWallet]);

  useEffect(() => {
    getDataLocal();
  }, [getDataLocal]);

  const handleChangeAccount = useCallback(
    (address: string | number) => {
      const walletInfo = listAddressOption.find((ele) => ele.value === address);
      if (walletInfo && walletInfo?.keyAccount) {
        dispatch(accountSliceActions.changeAccount(walletInfo.keyAccount));
        const encryptedPrivateKey = encrypt(walletInfo.keyAccount);
        localStorage.setItem(
          LOCAL_STORAGE_KEYS.currentAccount,
          JSON.stringify(encryptedPrivateKey),
        );
        setBalance("");
        setBalanceSGT("");
      }
    },
    [listAddressOption, dispatch],
  );

  const handleChangeNetwork = useCallback(
    (value: string | number) => {
      setNetwork(+value);
      setNetworkScan(`${NETWORK_SCAN[+value]}${accountWallet}`);
      dispatch(walletActions.handleSelectChainId(+value));
    },
    [dispatch, accountWallet],
  );

  const handleCreateAccount = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({ type: "popup/confirm-create-account", propsState: {} }),
    );
  }, [dispatch]);

  const handleImportAccount = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(modalSliceActions.addToQueue({ type: "popup/import-account", propsState: {} }));
  }, [dispatch]);

  const handleSendToken = useCallback(async () => {
    const currentChainIdProps = SUPPORTED_NETWORKS[network];
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/send-token",
        propsState: {
          networkToken: currentChainIdProps.nativeCurrency.symbol,
          balanceOfNetwork: balance,
          chainId,
          balanceSGT,
        },
      }),
    );
  }, [dispatch, network, balance, chainId, balanceSGT]);

  const getBalanceUser = useCallback(async () => {
    if (library.connection.url !== "metamask") {
      const rawBalance = await library.getBalance(accountWallet);
      const balance = formatEther(rawBalance);
      setBalance(balance);
      if (contractTMG) {
        const balanceSGT = await contractTMG.balanceOf(accountWallet);
        setBalanceSGT(formatBalance(balanceSGT));
      }
    }
  }, [library, accountWallet, contractTMG]);

  useEffect(() => {
    setNetwork(chainId);
  }, [chainId]);

  useEffect(() => {
    setNetworkScan(`${NETWORK_SCAN[network]}${accountWallet}`);
  }, [accountWallet, network]);

  useEffect(() => {
    getBalanceUser();
  }, [transactionStatus, library, accountWallet, latestBlock]);

  return (
    <Panel className="!rounded-none lg:!rounded-2xl mt-[10px] lg:mt-0 h-fit w-full rounded-t-[10px] rounded-b-[10px] p-6 lg:px-[30px] lg:pb-[60px] lg:py-[25px] dark:text-white">
      <div className="hidden lg:flex flex-row justify-end lg:justify-between item-center pb-[7px] border-b-0 lg:border-b-[1px] border-b-[#0000001a] text-[18px] leading-[25px] font-[600] ">
        <div className="hidden lg:block">{lang["wallet/sightn-wallet"]}</div>
        <div className="underline">
          <a rel="noreferrer" target="_blank" href={networkScan}>
            {lang["sightn-wallet/history"]}
          </a>
        </div>
      </div>
      <div className="mx-auto lg:w-[100%] lg:max-w-[330px]">
        <div className="flex gap-[10px] lg:gap-[20px] items-center justify-center lg:justify-center mb-[20px] lg:mb-[32px] lg:mt-[29px]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/star-icon.svg`}
            width={33}
            height={33}
            alt="star"
          />
          <div className="text-[25px] lg:text-[30px] font-[900] dark:text-white">
            {lang["sightn-wallet/title"]}
          </div>
        </div>
        <div className="flex lg:hidden flex-row justify-end lg:justify-between item-center mb-[28px] border-b-0 lg:border-b-[1px] border-b-[#0000001a] text-[18px] leading-[25px] font-[600] ">
          <div className="hidden lg:block">{lang["wallet/sightn-wallet"]}</div>
          <div className="underline">
            <a rel="noreferrer" target="_blank" href={networkScan}>
              {lang["sightn-wallet/history"]}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-[28px]">
          {/* <div>
                        <div className="mb-[5px] leading-[18px] text-[#000000B2] dark:text-[#FFFFFFB2]">
                            {lang["modal/network"]}
                        </div>
                        <SelectBox
                            options={listNetworkOption}
                            defaultValue={network}
                            customClassName="lg:min-w-[180px] min-w-[130px] border-[2px] border-[#0000001A] dark:bg-[#393939] dark:border-[#393939]"
                            showSelected={true}
                            darkThemeDownIcon={true}
                            onChange={handleChangeNetwork}
                        />
                    </div> */}
          <div>
            <div className="mb-[5px] leading-[18px] text-[#000000B2] dark:text-[#FFFFFFB2]">
              {lang["sightn-wallet/current-account"]}
            </div>
            <SelectBox
              options={listAddressOption}
              defaultValue={account}
              customClassName="lg:min-w-[180px] min-w-[130px] border-[2px] border-[#0000001A] dark:bg-[#393939] dark:border-[#393939]"
              showSelected={true}
              darkThemeDownIcon={true}
              optionsClass="!overflow-auto max-h-[300px]"
              onChange={handleChangeAccount}
            />
          </div>
          <div>
            <div className="mb-[5px] text-[#000000B2] dark:text-[#FFFFFFB2]">
              {lang["sightn-wallet/current-balance"]}
            </div>
            {balance && balanceSGT ? (
              <div className="bg-[#0000000D] dark:bg-[#FFFFFF0D] rounded-[10px] px-[16px] py-[10px]">
                <div className="mb-[5px]">
                  {balance} {SUPPORTED_NETWORKS[network]?.nativeCurrency.symbol}
                </div>
                <div>{formatIntBalance(balanceSGT)} FLKZ</div>
              </div>
            ) : (
              <div className="flex justify-center min-h-[73px]">
                <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
              </div>
            )}
          </div>
          <div className="pt-[30px] border-t-[1px] border-[#0000001A] dark:border-[#FFFFFF0D] flex flex-col gap-[15px]">
            <Button
              className="leading-[22px] contained-primary !text-base h-10 w-full  lg:px-5 lg:w-auto lg:min-w-[150px]"
              size="sm"
              disabled={!balance || !balanceSGT}
              onClick={handleSendToken}
            >
              {lang["sightn-wallet/send-token"]}
            </Button>
            <Button
              className="leading-[22px] dark:border-[#4E5156] dark:text-[#898989] outlined-gray text-[#555555] !text-base h-10 w-full  lg:px-5 lg:w-auto lg:min-w-[150px]"
              size="sm"
              onClick={handleCreateAccount}
            >
              {isCreating && (
                <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                  <LoadingIcon className="fill-icon animate-spin" />
                </div>
              )}
              {isCreating
                ? lang["sightn-wallet/creating-account"]
                : lang["sightn-wallet/create-account"]}
            </Button>
            <Button
              className="leading-[22px] dark:border-[#4E5156] dark:text-[#898989] outlined-gray text-[#555555] !text-base h-10 w-full  lg:px-5 lg:w-auto lg:min-w-[150px]"
              size="sm"
              onClick={handleImportAccount}
            >
              {lang["sightn-wallet/import-account"]}
            </Button>
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default SightnWallet;
