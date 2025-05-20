import cn from "classnames";
import moment from "moment";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect } from "react";
import { TOfferRecord, TRADING_EVENT, TTradingRecord } from "../classes/History";
import { TUserProfile } from "../classes/User";
import { TNft } from "../classes/nft";
import AppContext from "../contexts/AppContext";
import { historyActions } from "../features/marketplace/historySlice";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import offersApi from "../services/query/endpoints/offers";
import tradingApi from "../services/query/endpoints/trading";
import { getNftType, getTokenName } from "../utils/common";
import { formatIntBalance, shortenAddress, shortenString } from "../utils/format";
import { Button } from "./bases/Button";
import Table, { IColumn } from "./bases/Table";
import Panel from "./commons/Panel";

interface Props {
  className?: string;
  nft?: TNft;
  user?: TUserProfile;
  showOnlyHistory?: boolean;
}

const CharacterHistoryPanel = ({ className, nft, user, showOnlyHistory }: Props) => {
  const [getOfferList] = offersApi.useLazyGetOffersQuery();
  const [getTradingList] = tradingApi.useLazyGetTradingListQuery();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const { offerList, tradingList } = useAppSelector((state) => state.history);
  const { timeStampAction } = useAppSelector((state) => state.nft);
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const dispatch = useAppDispatch();

  const columns: IColumn<TTradingRecord>[] = [
    {
      title: lang["comp/event"] || "",
      dataIndex: "event",
      render: (text) => TRADING_EVENT[text as keyof typeof TRADING_EVENT],
    },
    {
      title: lang["card/price"] || "",
      dataIndex: "priceSGT",
      render: (text) => {
        return (
          <div className="w-full flex">
            <div className="mr-1">{formatIntBalance(text as string, 18)}</div>
            {getTokenName("1")}
          </div>
        );
      },
    },
    {
      title: lang["wallet/from"] || "",
      dataIndex: "fromUser",
      render: (_, item) => {
        return (
          <div className="w-full">
            {item?.fromUser?.email
              ? `${shortenString({
                  str: item?.fromUser?.email.split("@")[0] as string,
                  maxLength: 2,
                  character: "***",
                })}@${item?.fromUser?.email.split("@")[1] as string}`
              : item?.fromUser?.social
                ? shortenAddress({
                    str: item?.fromUser?.social.socialId as string,
                    character: "***",
                    start: 2,
                  })
                : item?.from && !item.fromUser
                  ? `${shortenString({
                      str: item?.from.split("@")[0] as string,
                      maxLength: 2,
                      character: "***",
                    })}@${item?.from.split("@")[1] as string}`
                  : "-"}
          </div>
        );
      },
    },
    {
      title: lang["wallet/to"] || "",
      dataIndex: "toUser",
      render: (_, item) => {
        return (
          <div className="w-full">
            {item?.toUser?.email
              ? `${shortenString({
                  str: item?.toUser?.email.split("@")[0] as string,
                  maxLength: 2,
                  character: "***",
                })}@${item?.toUser?.email.split("@")[1] as string}`
              : item?.toUser?.social
                ? shortenAddress({
                    str: item?.toUser?.social.socialId as string,
                    character: "***",
                    start: 2,
                  })
                : "-"}
          </div>
        );
      },
    },
    {
      title: lang["cd/date"] || "",
      dataIndex: "createdAt",
      render: (text) => moment(text as string).format("MM/DD/YYYY"),
    },
  ];

  const columnsOfferList: IColumn<TOfferRecord>[] =
    userProfile?.id === user?.id
      ? [
          {
            title: lang["comp/bid-amount"] || "",
            dataIndex: "price",
            render: (_, item) => `${formatIntBalance(item?.price)} ${getTokenName(item?.token)}`,
          },
          {
            title: lang["wallet/from"] || "",
            dataIndex: "from",
            render: (_, item) => {
              return (
                <div className="w-full">
                  {item?.user?.email
                    ? `${shortenString({
                        str: item.user.email.split("@")[0] as string,
                        maxLength: 2,
                        character: "***",
                      })}@${item.user.email.split("@")[1] as string}`
                    : item?.user?.social
                      ? shortenAddress({
                          str: item.user.social.socialId as string,
                          character: "***",
                          start: 2,
                        })
                      : item?.from && !item.user
                        ? `${shortenString({
                            str: item.from.split("@")[0] as string,
                            maxLength: 2,
                            character: "***",
                          })}@${item.from.split("@")[1] as string}`
                        : "-"}
                </div>
              );
            },
          },
          {
            title: lang["cd/date"] || "",
            dataIndex: "createdAt",
            render: (text) => moment(text as string).format("MM/DD/YYYY"),
          },
          {
            title: "",
            render: (_, item) => {
              return (
                <Button
                  className="contained-secondary mr-0 my-auto ml-auto"
                  onClick={() => handleClickAcceptBtn(item)}
                >
                  Accept
                </Button>
              );
            },
          },
        ]
      : [
          {
            title: lang["comp/bid-amount"] || "",
            dataIndex: "price",
            render: (_, item) => `${formatIntBalance(item?.price)} ${getTokenName(item?.token)}`,
          },
          {
            title: lang["wallet/from"] || "",
            dataIndex: "from",
            render: (_, item) => {
              return (
                <div className="w-full">
                  {item?.user?.email
                    ? `${shortenString({
                        str: item.user.email.split("@")[0] as string,
                        maxLength: 2,
                        character: "***",
                      })}@${item.user.email.split("@")[1] as string}`
                    : item?.user?.social
                      ? shortenAddress({
                          str: item.user.social.socialId as string,
                          character: "***",
                          start: 2,
                        })
                      : item?.from && !item.user
                        ? `${shortenString({
                            str: item.from.split("@")[0] as string,
                            maxLength: 2,
                            character: "***",
                          })}@${item.from.split("@")[1] as string}`
                        : "-"}
                </div>
              );
            },
          },
          {
            title: lang["cd/date"] || "",
            dataIndex: "createdAt",
            render: (text) => moment(text as string).format("MM/DD/YYYY"),
          },
        ];

  const handleClickAcceptBtn = useCallback(
    (item?: TOfferRecord) => {
      if (!item) return;
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/accept-offer",
          propsState: {
            ...item,
            nftId: nft?.id,
            nftType: getNftType((router.query.nftType as string) || ""),
          },
        }),
      );
    },
    [dispatch, nft?.id, router.query.nftType],
  );

  useEffect(() => {
    if (!nft?.id) return;
    getOfferList({ nftId: nft.id });
    getTradingList(nft.id);
  }, [nft?.id, getOfferList, getTradingList, timeStampAction]);

  useEffect(() => {
    return () => {
      dispatch(historyActions.setDefaultTableData());
    };
  }, [dispatch]);

  return (
    <>
      {showOnlyHistory ? (
        <div className="w-full overflow-y-auto">
          <Table
            className="mt-[18px] !min-w-[960px]"
            data={tradingList}
            columns={columns}
            showPagination={false}
            maxHeightContent="max-h-[330px]"
          />
        </div>
      ) : (
        <>
          <Panel className={`pt-5 px-6 pb-[24px] !rounded-none md:!rounded-2xl ${className}`}>
            <div className={cn("text-[18px] font-semibold text-black dark:text-white/90")}>
              {lang["comp/trading-history"]}
            </div>
            <div className="w-full overflow-y-auto scrollbar-thin-rounded">
              <Table
                className="mt-[12px]"
                data={tradingList}
                columns={columns}
                showPagination={false}
                maxHeightContent="max-h-[330px]"
                widthFitContent={true}
              />
            </div>
          </Panel>
          <Panel className={`pt-5 px-6 pb-[24px] !rounded-none md:!rounded-2xl ${className}`}>
            <div className={cn("text-[18px] font-semibold text-black dark:text-white/90")}>
              {lang["comp/offer-list"]}
            </div>
            <div className="w-full overflow-y-auto scrollbar-thin-rounded">
              <Table
                className="mt-[25px]"
                data={offerList}
                columns={columnsOfferList}
                showPagination={false}
                maxHeightContent="max-h-[330px]"
                widthFitContent={true}
              />
              {/* )} */}
            </div>
          </Panel>
        </>
      )}
    </>
  );
};

export default CharacterHistoryPanel;
