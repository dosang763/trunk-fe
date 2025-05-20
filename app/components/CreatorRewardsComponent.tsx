import { TUserWebtoonAuthor, WITHDRAW_STATUS } from "../classes/User";
import Panel from "./commons/Panel";
import cn from "classnames";
import AppContext from "../contexts/AppContext";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { formatIntBalance, shortenAddress, shortenString } from "../utils/format";
import { SGTIcon } from "./icons/SGTIcon";
import Table, { IColumn } from "./bases/Table";
import { TClaimRewardItem } from "../classes/MetaData";
import { DEFAULT_CHAIN_ID, NETWORK_DETAILS } from "../config/network";
import walletApi from "../services/query/endpoints/wallet";
import moment from "moment";
import { Button } from "./bases/Button";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { Input } from "./bases/Input";
import { TDatePicker } from "./MyActivitiesFilters";
import BigNumber from "bignumber.js";
import { modalSliceActions } from "../features/modal/modal";
import { DEFAULT_TOKEN } from "../config/token";
import { ETypeUpdateRequest, TWithdrawTokenArgsReturn } from "../classes/Contract";
import userApi from "../services/query/endpoints/user";
import { useConnectWallet, useWeb3Activity } from "../hooks/useWeb3Activity";
import WrongNetworkNotification from "./WrongNetworkNotification";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { WalletSelections } from "../constants/walletSelection";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { TMG_ADDRESS, TOOMICS_ADDRESS } from "../constants/contractAddress";
import { useTokenContract, useToomicsContract } from "../hooks/useContract";
import { useDetectMobileDevice } from "../hooks/useDetectMobileDevice";
import { wagmiReadContract, wagmiWriteContract } from "../utils/wagmiActions";
import { addTransaction } from "../features/contract/contractSlice";
import { Transaction } from "ethers";
import { ERROR_TRANSACTION } from "../constants/web3";
import { TypeTransaction } from "../constants/transactions";
import classNames from "classnames";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";

type Props = {
  webtoonAuthor: TUserWebtoonAuthor;
  className?: string;
};

export const CreatorRewardsComponent = ({ webtoonAuthor, className }: Props) => {
  const { account, chainId, isConnected, isSupportedNetwork, privateKey } = useConnectWallet();
  const { selectedChain } = useAppSelector((state) => state.wallet);
  const isMobile = useDetectMobileDevice();
  const [isUnderSm] = useWindowResizeMobile(640);
  const context = useWeb3Activity();
  const { lang } = useContext(AppContext).state;
  const [getListWithdrawWebtoonAuthor, { data, isSuccess }] =
    walletApi.useLazyGetListWithdrawRequestWebtoonAuthorQuery();
  const [handleWithdrawToken] = walletApi.useWithdrawTokenMutation();
  const [dataWithdraw, setDataWithdraw] = useState<TClaimRewardItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(isMobile ? 4 : 10);
  const [fromTime, setFromTime] = useState(moment().format("YYYY-MM-DD"));
  const [toTime, setToTime] = useState(moment().format("YYYY-MM-DD"));
  const dispatch = useAppDispatch();
  const [asset] = useState<string>(DEFAULT_TOKEN);
  const { networkClaim } = useAppSelector((state) => state.wallet);
  const [isRefeshWidhrawHistory, setIsRefeshWidhrawHistory] = useState(false);
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [isPending, setIsPending] = useState<boolean>(false);
  const walletStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  const toomicsContract = useToomicsContract(context, selectedChain, privateKey);
  const toonTokenContract = useTokenContract(
    context,
    selectedChain,
    privateKey,
    TMG_ADDRESS[chainId],
  );

  const handleChangeDate = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, key: "from" | "to") => {
      setPage(1);
      if (key === "from") {
        setFromTime(e.target.value);
      } else {
        setToTime(e.target.value);
      }
    },
    [fromTime, toTime],
  );

  const handleBlurDate = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, key: "from" | "to", picker: TDatePicker) => {
      let dateData;

      if (moment(e.target.value).valueOf() > picker.maxValue) {
        dateData = picker.maxDate;
      } else if (moment(e.target.value).valueOf() < picker.minValue) {
        dateData = picker.minDate;
      } else if (isNaN(moment(e.target.value).valueOf())) {
        dateData = moment().format("YYYY-MM-DD");
      } else {
        dateData = e.target.value;
      }

      setPage(1);
      if (key === "from") {
        setFromTime(dateData);
      } else {
        setToTime(dateData);
      }
    },
    [fromTime, toTime],
  );

  const fromDatePicker: TDatePicker = useMemo(() => {
    return {
      minValue: moment("0000-01-01").valueOf(),
      minDate: moment("0000-01-01").format("YYYY-MM-DD"),
      maxValue: moment(toTime).valueOf(),
      maxDate: moment(toTime).format("YYYY-MM-DD"),
    };
  }, [fromTime, toTime]);

  const toDatePicker: TDatePicker = useMemo(() => {
    return {
      minValue: moment(fromTime).valueOf(),
      minDate: moment(fromTime).format("YYYY-MM-DD"),
      maxValue: moment().valueOf(),
      maxDate: moment().format("YYYY-MM-DD"),
    };
  }, [fromTime, toTime]);

  const handleDataWithdraw = useCallback(() => {
    if (data) {
      setTotal(data.total);
      setTotalPage(data.totalPage);
    }

    if (data && data.data) {
      if (page === 1 || !isUnderSm) {
        setDataWithdraw([
          {
            chainId: DEFAULT_CHAIN_ID,
            amount: webtoonAuthor.pendingGT,
          } as TClaimRewardItem,
          ...data.data,
        ]);
      } else {
        setDataWithdraw((prev) => [...prev, ...data.data]);
      }
    }
  }, [data, page, isUnderSm, webtoonAuthor.pendingGT]);

  useEffect(() => {
    handleDataWithdraw();
  }, [data, isSuccess, webtoonAuthor]);

  useEffect(() => {
    getListWithdrawWebtoonAuthor({
      page,
      limit,
      fromTime,
      toTime,
    });

    if (isRefeshWidhrawHistory) {
      setPage(1);
      getUserProfile(undefined);
    }
    setIsRefeshWidhrawHistory(false);
  }, [page, limit, fromTime, toTime, isRefeshWidhrawHistory]);

  const handleChangeItemPerPage = useCallback(
    (size: number) => {
      setLimit(size);
    },
    [limit],
  );

  const handleChangePage = useCallback(
    (page: number) => {
      setPage(page);
    },
    [page],
  );

  const submitClaimRequest = useCallback(() => {
    if (
      new BigNumber(webtoonAuthor.pendingGT).isLessThan(1) ||
      new BigNumber(webtoonAuthor.pendingGT).isZero()
    )
      return;

    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-your-claim-token",
        propsState: {
          asset: asset as ETypeUpdateRequest,
          amount: webtoonAuthor.pendingGT,
          networkClaim,
          isWebtoonAuthor: true,
          setIsRefeshWidhrawHistory,
        },
      }),
    );
  }, [webtoonAuthor, dispatch, asset, networkClaim]);

  const getBalanceOfToomics = useCallback(
    async (chainId: number) => {
      if (!toonTokenContract) return;
      if (isMobile && walletStorage === WalletSelections.METAMASK) {
        return await wagmiReadContract({
          typeContract: "tmg",
          functionName: "balanceOf",
          chainId: chainId,
          args: [TOOMICS_ADDRESS[chainId]],
        });
      } else {
        return await toonTokenContract.balanceOf(TOOMICS_ADDRESS[chainId]);
      }
    },
    [toonTokenContract, isMobile, walletStorage],
  );

  const handleOpenPopupConfirm = useCallback(
    (id: number, isToken: boolean) => {
      if (isToken) {
        dispatch(modalSliceActions.shiftFromQueue());
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-transaction",
            propsState: {
              id,
              typeTransaction: TypeTransaction.WITHDRAW_TOKEN,
            },
          }),
        );
      } else {
        dispatch(modalSliceActions.shiftFromQueue());
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-transaction",
            propsState: {
              id,
              typeTransaction: TypeTransaction.WITHDRAW_NFT,
            },
          }),
        );
      }
    },
    [dispatch],
  );

  const handleConfirmClaimToken = useCallback(
    async (id: number) => {
      if (!account || !chainId) return;
      const response = await handleWithdrawToken({
        withdrawRequestId: id,
        userWalletAddress: account,
        chainId,
      });
      if ((response as { data: TWithdrawTokenArgsReturn })?.data) {
        const { amount, nonce, signature, tokenAddress, userId, withdrawRequestId } = (
          response as { data: TWithdrawTokenArgsReturn }
        ).data.data;

        const balanceOfToomics = await getBalanceOfToomics(chainId);

        if (new BigNumber(amount).gt(balanceOfToomics)) {
          return dispatch(
            toastMessageActions.addToastMessage({
              type: "danger",
              title: "Withdraw unavailable.",
              description: "SGT amount in the contract is not enough for this.",
            }),
          );
        }

        if (!toomicsContract) return;
        const args = [[signature], nonce, userId, withdrawRequestId, tokenAddress, amount];
        if (isMobile && walletStorage === WalletSelections.METAMASK) {
          const result = await wagmiWriteContract({
            typeContract: "toomics",
            functionName: "withdrawToken",
            chainId: chainId,
            args: [...args],
          });

          if (result?.status && result?.status === "success" && result?.transactionHash) {
            setIsPending(false);
            setIsRefeshWidhrawHistory(true);
            dispatch(modalSliceActions.shiftFromQueue());
            dispatch(
              addTransaction({
                action: "withdraw",
                chainId,
                hash: result.transactionHash,
              }),
            );
          } else {
            setIsPending(false);
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              }),
            );
          }
        } else {
          toomicsContract.estimateGas
            .withdrawToken(...args)
            .then((gasLimit) => {
              return toomicsContract.withdrawToken(...args, { gasLimit });
            })
            .then((tx: Transaction) => {
              setIsPending(false);
              if (tx?.hash) {
                setIsRefeshWidhrawHistory(true);
                dispatch(modalSliceActions.shiftFromQueue());
                dispatch(
                  addTransaction({
                    action: "withdraw",
                    chainId,
                    hash: tx.hash,
                  }),
                );
              }
            })
            .catch(({ code }) => {
              setIsPending(false);
              if (
                code === ERROR_TRANSACTION.reject.codeNumber ||
                code === ERROR_TRANSACTION.reject.codeString
              ) {
                dispatch(
                  toastMessageActions.addToastMessage({
                    type: "danger",
                    title: "Signature rejected",
                  }),
                );
              }
            });
        }
      }
    },
    [
      account,
      chainId,
      dispatch,
      getBalanceOfToomics,
      handleWithdrawToken,
      toomicsContract,
      isMobile,
      walletStorage,
    ],
  );

  const handleOnclickWithdrawButton = useCallback(
    async (id: number, isToken: boolean) => {
      if (isPending) return;
      setIsPending(true);
      const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

      switch (walletSelected) {
        case WalletSelections.METAMASK: {
          await handleConfirmClaimToken(id);
          break;
        }

        case WalletSelections.SIGHTNWALLET: {
          handleOpenPopupConfirm(id, isToken);
          setIsPending(false);
          break;
        }

        default: {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "danger",
              title: "Invalid wallet !!!",
            }),
          );
          break;
        }
      }
    },
    [dispatch, handleConfirmClaimToken, handleOpenPopupConfirm, isPending],
  );

  const columns: IColumn<TClaimRewardItem>[] = [
    {
      title: "Network",
      dataIndex: "chainId",
      render: (_, item) => (item?.chainId ? NETWORK_DETAILS[+item?.chainId].name : ""),
    },
    {
      title: "Withdrawable FLKZ",
      dataIndex: "amount",
      render: (_, item) => (item?.amount ? `${formatIntBalance(item?.amount)} FLKZ` : ""),
    },
    {
      title: "Requested Date",
      dataIndex: "createdAt",
      render: (_, item) =>
        item?.createdAt ? moment(item?.createdAt as string).format("MM/DD/YYYY HH:mm:ss") : "",
    },
    {
      title: "Requested FLKZ",
      dataIndex: "amount",
      render: (_, item) =>
        item?.createdAt && item?.amount ? `${formatIntBalance(item?.amount)} FLKZ` : "",
    },
    {
      title: "Withdrew Date",
      dataIndex: "withdrawDate",
      render: (_, item) =>
        item?.withdrawDate
          ? moment(item?.withdrawDate as string).format("MM/DD/YYYY HH:mm:ss")
          : "",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (_, item) => {
        return item?.status === undefined ? (
          <Button
            className="contained-primary text-[12px] leading-[16px] rounded-[6px]"
            disabled={
              !item?.amount ||
              new BigNumber(item?.amount).isLessThan(1) ||
              new BigNumber(item?.amount).isZero()
            }
            onClick={submitClaimRequest}
          >
            Request FLKZ
          </Button>
        ) : item?.status === WITHDRAW_STATUS.PENDING ? (
          <div className="text-[16px] leading-[22px] text-[#EE312F]">Requested</div>
        ) : item?.status === WITHDRAW_STATUS.DONE ? (
          <div className="text-[16px] leading-[22px] text-[#00A0F2]">Complete</div>
        ) : item?.status === WITHDRAW_STATUS.REJECTED ? (
          <div className="text-[16px] leading-[22px] text-[#EE312F]">Rejected</div>
        ) : item?.status === WITHDRAW_STATUS.APPROVED ? (
          <Button
            className="contained-secondary text-[12px] leading-[16px] rounded-[6px]"
            disabled={
              isConnected && !isSupportedNetwork && account === webtoonAuthor.address ? true : false
            }
            onClick={() => handleOnclickWithdrawButton(item.id, !!item.amount)}
          >
            Withdraw FLKZ
          </Button>
        ) : (
          ""
        );
      },
    },
  ];

  return (
    <div>
      <Panel isShadow={false} className={cn("py-6 px-4 lg:px-8", className)}>
        <div className="flex flex-row items-center gap-3 text-h6 font-semibold dark:text-white">
          <div className="flex justify-between w-full items-center">
            <div className="flex items-center gap-[6px]">
              <div>Account</div>
            </div>
          </div>
        </div>
        <div className="mt-3 px-[20px] py-[10px] lg:py-[15px] w-full flex flex-col lg:flex-row lg:items-center bg-black/5 dark:bg-white/5 rounded-[10px] gap-[10px]">
          <div className="flex justify-between">
            <div className="flex flex-row gap-2 shrink-0 items-center mr-5">
              <div className="text-black/50 dark:text-white/50 text-[14px]">Author</div>
            </div>
            <div className="w-fit font-semibold dark:text-white truncate lg:pr-8 text-[14px]">
              {webtoonAuthor?.name}
            </div>
          </div>
          <div className="flex justify-between">
            <div className="flex flex-row gap-2 shrink-0 items-center mr-5">
              <div className="text-black/50 dark:text-white/50 text-[14px]">
                {lang["wallet/wallet-address"]}
              </div>
            </div>
            <div className="w-fit font-semibold dark:text-white truncate lg:pr-8 text-[14px]">
              {shortenAddress({ str: webtoonAuthor?.address, start: 10 })}
            </div>
          </div>
        </div>
        <div className="mt-3 text-h9 grid grid-cols-1 lg:grid-cols-3 lg:grid-flow-col gap-y-[5px] gap-x-[20px]">
          <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
            <div className="text-black/70 lg:text-black dark:text-white/70 dark:lg:text-white/90">
              Total Revenue
            </div>
            <div className="flex row items-center justify-between font-semibold text-black dark:text-white/90">
              <div className="flex items-center">
                <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                  <SGTIcon />
                </div>
                FLKZ
              </div>
              {shortenString({
                str: formatIntBalance(webtoonAuthor?.earningsGT, 3),
                maxLength: 30,
              })}
            </div>
          </div>
          <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
            <div className="text-black/70 lg:text-black dark:text-white/70 dark:lg:text-white/90">
              Total Withdrew Amount
            </div>
            <div className="flex row items-center justify-between font-semibold text-black dark:text-white/90">
              <div className="flex items-center">
                <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                  <SGTIcon />
                </div>
                FLKZ
              </div>
              {shortenString({
                str: formatIntBalance(webtoonAuthor?.earnedGT, 3),
                maxLength: 30,
              })}
            </div>
          </div>
          <div className="flex flex-col bg-[#F9E0E1] dark:bg-[#5E3738] px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
            <div className="text-black/70 lg:text-black dark:text-white/70 dark:lg:text-white/90">
              Withdrawable FLKZ
            </div>
            <div className="flex row items-center justify-between font-semibold text-black dark:text-white/90">
              <div className="flex items-center">
                <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                  <SGTIcon />
                </div>
                FLKZ
              </div>
              {shortenString({
                str: formatIntBalance(webtoonAuthor?.pendingGT, 3),
                maxLength: 30,
              })}
            </div>
          </div>
        </div>
      </Panel>

      {isConnected && !isSupportedNetwork && account && (
        <WrongNetworkNotification contextWeb3={context} className="mt-7" />
      )}

      <Panel isShadow={false} className={cn("py-6 px-4 lg:px-8", className)}>
        <div className="flex flex-col lg:flex-row lg:justify-between">
          <div className="text-h6 font-semibold dark:text-white">Withdraw history</div>
          <div className="flex gap-x-1 text-right mt-[20px] lg:mt-0">
            <Input
              type="date"
              className="input-sm input-border cursor-pointer input-date !text-sm lg:!text-base w-full lg:w-auto"
              value={fromTime}
              onChange={(e) => handleChangeDate(e, "from")}
              onBlur={(e) => handleBlurDate(e, "from", fromDatePicker)}
              min={fromDatePicker.minDate}
              max={fromDatePicker.maxDate}
            />
            <div className="mx-1 min-w-[10px] w-[10px] h-[2px] bg-gray-d9 my-auto"></div>
            <Input
              type="date"
              className="input-sm input-border cursor-pointer input-date !text-sm lg:!text-base w-full lg:w-auto"
              value={toTime}
              onChange={(e) => handleChangeDate(e, "to")}
              onBlur={(e) => handleBlurDate(e, "to", toDatePicker)}
              min={toDatePicker.minDate}
              max={toDatePicker.maxDate}
            />
          </div>
        </div>
        <div className="w-full overflow-auto relative mt-[30px]">
          {isUnderSm ? (
            <div>
              {dataWithdraw.map((item, index) => {
                return (
                  <div
                    key={index}
                    className={classNames(
                      "rounded-[10px] border-[1px] border-black/10 dark:border-white/10 px-[20px] py-[15px]",
                      {
                        "mt-[10px]": index !== 0,
                      },
                    )}
                  >
                    <div className="flex justify-between text-[14px] leading-[14px]">
                      <div className="text-black/70 dark:text-[#898989]">Withdrawable FLKZ</div>
                      <div className="font-semibold dark:text-white">
                        {item?.amount ? `${formatIntBalance(item?.amount)} FLKZ` : ""}
                      </div>
                    </div>
                    <div className="flex justify-between text-[14px] leading-[14px] mt-[15px]">
                      <div className="text-black/70 dark:text-[#898989]">Requested Date</div>
                      <div className="font-semibold dark:text-white">
                        {item?.createdAt
                          ? moment(item?.createdAt as string).format("MM/DD/YYYY HH:mm:ss")
                          : ""}
                      </div>
                    </div>
                    <div className="flex justify-between text-[14px] leading-[14px] mt-[15px]">
                      <div className="text-black/70 dark:text-[#898989]">Requested FLKZ</div>
                      <div className="font-semibold dark:text-white">
                        {item?.createdAt && item?.amount
                          ? `${formatIntBalance(item?.amount)} FLKZ`
                          : ""}
                      </div>
                    </div>
                    <div className="flex justify-between text-[14px] leading-[14px] mt-[15px]">
                      <div className="text-black/70 dark:text-[#898989]">Withdrew Date</div>
                      <div className="font-semibold dark:text-white">
                        {item?.withdrawDate
                          ? moment(item?.withdrawDate as string).format("MM/DD/YYYY HH:mm:ss")
                          : ""}
                      </div>
                    </div>
                    <div className="mt-[15px]">
                      {item?.status === undefined ? (
                        <Button
                          className="contained-primary text-[16px] leading-[22px] rounded-[10px] w-full h-[38px]"
                          disabled={
                            !item?.amount ||
                            new BigNumber(item?.amount).isLessThan(1) ||
                            new BigNumber(item?.amount).isZero()
                          }
                          onClick={submitClaimRequest}
                        >
                          Request FLKZ
                        </Button>
                      ) : item?.status === WITHDRAW_STATUS.PENDING ? (
                        <div className="text-[16px] leading-[22px] text-[#EE312F] flex justify-end">
                          <div>Requested</div>
                        </div>
                      ) : item?.status === WITHDRAW_STATUS.DONE ? (
                        <div className="text-[16px] leading-[22px] text-[#00A0F2] flex justify-end">
                          <div>Complete</div>
                        </div>
                      ) : item?.status === WITHDRAW_STATUS.REJECTED ? (
                        <div className="text-[16px] leading-[22px] text-[#EE312F] flex justify-end">
                          <div>Rejected</div>
                        </div>
                      ) : item?.status === WITHDRAW_STATUS.APPROVED ? (
                        <Button
                          className="contained-secondary text-[12px] leading-[16px] rounded-[10px] w-full h-[38px]"
                          disabled={
                            isConnected && !isSupportedNetwork && account === webtoonAuthor.address
                              ? true
                              : false
                          }
                          onClick={() => handleOnclickWithdrawButton(item.id, !!item.amount)}
                        >
                          Withdraw FLKZ
                        </Button>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                );
              })}

              {totalPage > page && (
                <Button
                  className="contained-default text-[16px] leading-[22px] rounded-[10px] w-full h-[38px] mt-[20px]"
                  onClick={() => handleChangePage(page + 1)}
                >
                  View more
                </Button>
              )}
            </div>
          ) : (
            <Table
              columns={columns}
              data={dataWithdraw}
              displayIndexNumber
              handleChangePage={handleChangePage}
              filter={{
                page,
                size: limit,
                total,
              }}
              isDisplayHeaderCenter={true}
              customDisplayData="flex flex-row items-center justify-center"
              handleChangeItemPerPage={handleChangeItemPerPage}
            />
          )}
        </div>
      </Panel>
    </div>
  );
};
