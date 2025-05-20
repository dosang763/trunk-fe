import cn from "classnames";
import moment from "moment";
import React, { useCallback, useContext, useEffect, useMemo } from "react";
import { THistoryRecordData, TX_HISTORY_TYPE, WITHDRAW_STATUS } from "../classes/User";
import { DEFAULT_CHAIN_ID, NETWORK_DETAILS, SUPPORTED_NETWORKS } from "../config/network";
import {
  NFT_BADGE_ADDRESS,
  NFT_CHARACTER_ADDRESS,
  NFT_EQUIPMENT_ADDRESS,
  TMG_ADDRESS,
} from "../constants/contractAddress";
import AppContext from "../contexts/AppContext";
import { walletActions } from "../features/profile/walletSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import walletApi from "../services/query/endpoints/wallet";
import { getNftType, getTokenName } from "../utils/common";
import { formatIntBalance, shortenAddress, shortenString } from "../utils/format";
import { Input } from "./bases/Input";
import Table, { IColumn } from "./bases/Table";
import Tooltip from "./bases/Tooltip";
import Panel from "./commons/Panel";

type Props = {
  className?: string;
};

type TDatePicker = {
  minValue: number;
  minDate: string;
  maxValue: number;
  maxDate: string;
};

const MyHistoryPanel = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { historyFilters, historyList } = useAppSelector((state) => state.wallet);

  const [getHistoryList] = walletApi.useLazyGetHistoryListQuery();

  const { lang } = useContext(AppContext).state;

  const getActionName = useCallback(
    (action: TX_HISTORY_TYPE) => {
      switch (action) {
        case TX_HISTORY_TYPE.DEPOSIT_NFT:
        case TX_HISTORY_TYPE.DEPOSIT_TOKEN:
          return `${lang["comp/deposit"]}`;
        case TX_HISTORY_TYPE.WITHDRAW_NFT:
        case TX_HISTORY_TYPE.WITHDRAW_TOKEN:
          return `${lang["comp/withdraw"]}`;
        default:
          return `${lang["comp/claim"]}`;
      }
    },
    [lang],
  );

  const getTokenNameByAddress = useCallback(
    (address: string, chainId: number, tokenType: "0" | "1" | null) => {
      if (tokenType) {
        return getTokenName(tokenType) || "";
      }
      switch (address?.toLowerCase()) {
        case TMG_ADDRESS[chainId]?.toLowerCase():
          return "FLKZ";
        case NFT_BADGE_ADDRESS[chainId]?.toLowerCase():
          return `${lang["comp/badge"]}`;
        case NFT_CHARACTER_ADDRESS[chainId]?.toLowerCase():
          return `${lang["comp/character"]}`;
        case NFT_EQUIPMENT_ADDRESS[chainId]?.toLowerCase():
          return `${lang["comp/equipment"]}`;
        default:
          return "";
      }
    },
    [lang],
  );

  const getAssetField = useCallback(
    (record?: THistoryRecordData): { shorten: string; full: string } => {
      if (!record)
        return {
          shorten: "",
          full: "",
        };
      if (record.amount) {
        return {
          shorten: `${shortenString({
            str: formatIntBalance(record.amount),
            maxLength: 20,
            isNumber: true,
          })} ${getTokenNameByAddress(record.token_address, record.chain_id, record.token_type)}`,
          full: `${formatIntBalance(record.amount)} ${getTokenNameByAddress(
            record.token_address,
            record.chain_id,
            record.token_type,
          )}`,
        };
      } else {
        if (record.type) {
          return {
            shorten: getTokenNameByAddress(
              record.collection_address,
              record.chain_id,
              record.token_type,
            ),
            full: record.nfts?.toString() || "",
          };
        }
        return {
          shorten: `${getNftType(JSON.parse(record.nfts || "")?.[0].type)}`,
          full: `${JSON.parse(record.nfts || "")
            ?.map((item: { id: number }) => item.id)
            .join(", ")}`,
        };
      }
    },
    [getTokenNameByAddress],
  );

  const getStatusField = useCallback(
    (record?: THistoryRecordData): React.ReactNode => {
      if (!record) return;
      if (record.tx)
        return (
          <a
            href={`${
              SUPPORTED_NETWORKS[record.chain_id || DEFAULT_CHAIN_ID]?.blockExplorerUrls?.[0]
            }/tx/${record.tx}`}
            target="blank"
            className="text-secondary-3"
          >
            View in transaction
          </a>
        );
      switch (record.status) {
        case WITHDRAW_STATUS.APPROVED:
          return <>{lang["comp/claim-approved"]}</>;
        case WITHDRAW_STATUS.DONE:
          return <>{lang["comp/withdrawn"]}</>;
        case WITHDRAW_STATUS.REJECTED:
          return <>{lang["comp/claim-rejected"]}</>;
        case WITHDRAW_STATUS.PENDING:
          return <>{lang["comp/claim-submitted"]}</>;

        default:
          break;
      }
    },
    [lang],
  );

  const columns: IColumn<THistoryRecordData>[] = [
    {
      title: lang["profile/time"] || "",
      dataIndex: "updated_at",
      render: (text) => moment(text as string).format("MM/DD/YYYY HH:mm:ss"),
    },
    {
      title: lang["profile/action"] || "",
      dataIndex: "type",
      render: (text) => getActionName(text as TX_HISTORY_TYPE),
    },
    {
      title: lang["profile/asset"] || "",
      render: (_, item, index) => (
        <Tooltip
          message={getAssetField(item).full}
          className="whitespace-nowrap min-w-[50px]"
          positionX={index === 0 ? "bottom" : "top"}
        >
          <div className="whitespace-nowrap">{getAssetField(item).shorten}</div>
        </Tooltip>
      ),
    },
    {
      title: lang["modal/network"] || "",
      dataIndex: "chain_id",
      render: (text) => (text ? NETWORK_DETAILS[Number(text)]?.name : "-"),
    },
    {
      title: lang["wallet/wallet-address"] || "",
      dataIndex: "requester",
      render: (text, _, index) => (
        <Tooltip message={text as string} positionX={index === 0 ? "bottom" : "top"}>
          {text ? shortenAddress({ str: text as string }) : "-"}
        </Tooltip>
      ),
    },
    {
      title: "",
      render: (_, item) => getStatusField(item),
    },
  ];

  const handleChangePage = useCallback(
    (page: number) => {
      dispatch(
        walletActions.handleHistoryChangePageFilter({
          ...historyFilters,
          page,
        }),
      );
    },
    [dispatch, historyFilters],
  );

  const handleChangeItemPerPage = useCallback(
    (size: number, page: number) => {
      dispatch(
        walletActions.handleHistoryChangePageFilter({
          ...historyFilters,
          page,
          limit: size,
        }),
      );
    },
    [historyFilters, dispatch],
  );

  const fromDatePicker: TDatePicker = useMemo(() => {
    return {
      minValue: moment("0000-01-01").valueOf(),
      minDate: moment("0000-01-01").format("YYYY-MM-DD"),
      maxValue: moment(historyFilters.to).valueOf(),
      maxDate: moment(historyFilters.to).format("YYYY-MM-DD"),
    };
  }, [historyFilters]);

  const toDatePicker: TDatePicker = useMemo(() => {
    return {
      minValue: moment(historyFilters.from).valueOf(),
      minDate: moment(historyFilters.from).format("YYYY-MM-DD"),
      maxValue: moment().valueOf(),
      maxDate: moment().format("YYYY-MM-DD"),
    };
  }, [historyFilters]);

  const handleChangeDate = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, key: "from" | "to") => {
      dispatch(
        walletActions.handleHistoryChangePageFilter({
          ...historyFilters,
          [key]: e.target.value,
        }),
      );
    },
    [dispatch, historyFilters],
  );

  const handleBlurDate = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, key: "from" | "to", picker: TDatePicker) => {
      if (moment(e.target.value).valueOf() > picker.maxValue) {
        dispatch(
          walletActions.handleHistoryChangePageFilter({
            ...historyFilters,
            [key]: picker.maxDate,
          }),
        );
        return;
      }

      if (moment(e.target.value).valueOf() < picker.minValue) {
        dispatch(
          walletActions.handleHistoryChangePageFilter({
            ...historyFilters,
            [key]: picker.minDate,
          }),
        );
        return;
      }

      if (isNaN(moment(e.target.value).valueOf())) {
        dispatch(
          walletActions.handleHistoryChangePageFilter({
            ...historyFilters,
            [key]: moment().format("YYYY-MM-DD"),
          }),
        );
        return;
      }

      dispatch(
        walletActions.handleHistoryChangePageFilter({
          ...historyFilters,
          [key]: e.target.value,
        }),
      );
    },
    [dispatch, historyFilters],
  );

  useEffect(() => {
    const args = {
      from: historyFilters.from,
      to: historyFilters.to,
      page: historyFilters.page,
      limit: historyFilters.limit,
    };
    getHistoryList(args);
  }, [
    getHistoryList,
    historyFilters.page,
    historyFilters.limit,
    historyFilters.from,
    historyFilters.to,
  ]);

  useEffect(() => {
    return () => {
      dispatch(
        walletActions.handleHistoryChangePageFilter({
          page: 1,
          limit: 10,
          from: moment().format("YYYY-MM-DD"),
          to: moment().format("YYYY-MM-DD"),
          total: 0,
        }),
      );
    };
  }, [dispatch]);

  return (
    <Panel isShadow={false} className={cn("py-6 px-4 lg:px-8", className)}>
      <div className="text-h6 font-semibold dark:text-white">History</div>
      <hr className="dark:border-white/[.05]" />
      <div className="flex gap-x-1 text-right mt-4 mb-6 justify-end w-full">
        <Input
          type="date"
          className="input-sm input-border cursor-pointer input-date !text-sm lg:!text-base grow lg:grow-0"
          value={historyFilters.from}
          onChange={(e) => handleChangeDate(e, "from")}
          onBlur={(e) => handleBlurDate(e, "from", fromDatePicker)}
          min={fromDatePicker.minDate}
          max={fromDatePicker.maxDate}
        />
        <div className="mx-1 w-[10px] h-[2px] bg-gray-d9 my-auto"></div>
        <Input
          type="date"
          className="input-sm input-border cursor-pointer input-date !text-sm lg:!text-base grow lg:grow-0"
          value={historyFilters.to}
          onChange={(e) => handleChangeDate(e, "to")}
          onBlur={(e) => handleBlurDate(e, "to", toDatePicker)}
          min={toDatePicker.minDate}
          max={toDatePicker.maxDate}
        />
      </div>
      <div className="w-full overflow-y-auto lg:overflow-visible">
        <Table
          columns={columns}
          data={historyList}
          displayIndexNumber
          handleChangePage={handleChangePage}
          filter={{
            ...historyFilters,
            size: historyFilters.limit,
          }}
          handleChangeItemPerPage={handleChangeItemPerPage}
        />
      </div>
    </Panel>
  );
};

export default MyHistoryPanel;
