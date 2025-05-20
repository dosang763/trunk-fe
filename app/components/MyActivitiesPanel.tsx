import BigNumber from "bignumber.js";
import cn from "classnames";
import moment from "moment";
import { useCallback, useContext, useEffect } from "react";
import { ACTIVITY_SUBTYPE, TUserActivities } from "../classes/User";
import AppContext from "../contexts/AppContext";
import { profileActions } from "../features/profile/profileSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import userApi from "../services/query/endpoints/user";
import { formatReadingTimeRequired } from "../utils/format";
import Table, { IColumn } from "./bases/Table";
import Panel from "./commons/Panel";
import MyActivitiesFilters from "./MyActivitiesFilters";
import { EEventPartnerSite } from "../classes/Event";
import { capitalizeFirstLetter } from "../utils/common";

type Props = {
  className?: string;
  nftId?: string;
};

export const getAmount = (type: string, asset: string) => {
  let strReturn = type;
  const listDeduct: string[] = JSON.parse(asset);
  listDeduct.map((item, index) => {
    strReturn = strReturn + " #" + item;
    if (index !== listDeduct.length - 1) strReturn += ", ";
  });
  return strReturn;
};

const MyActivitiesPanel = ({ className, nftId }: Props) => {
  const dispatch = useAppDispatch();
  const {
    myProfile: {
      filters,
      myActivitiesFilter,
      tabActivity,
      earningList,
      spendingList,
      totalRowsActivities,
    },
  } = useAppSelector((state) => state.profile);

  const [getUserActivities] = userApi.useLazyGetUserActivitiesQuery();

  const { lang } = useContext(AppContext).state;

  const getPartner = (item?: TUserActivities) => {
    if (!item) return "-";
    switch (item.subType) {
      case ACTIVITY_SUBTYPE.READ_TO_EARN:
        return item?.describe?.webtoonEpisodesId
          ? "TOO3"
          : capitalizeFirstLetter(EEventPartnerSite.TOOMICS);
      case ACTIVITY_SUBTYPE.READ_TO_EARN_WITH_EVENT:
        const note = JSON.parse(item?.note as any);
        return capitalizeFirstLetter(note.partnerSite);
      default:
        return "-";
    }
  };

  const getAction = (item?: TUserActivities) => {
    if (!item) return "";
    if (tabActivity === "0") {
      switch (item.subType) {
        case ACTIVITY_SUBTYPE.READ_TO_EARN:
          return `Read - ${item.describe?.comics || ""} - ep ${
            item.describe?.episode ? Number(item.describe?.episode) : item.describe?.episodeString
          }`;
        case ACTIVITY_SUBTYPE.READ_TO_EARN_WITH_EVENT:
          const note = JSON.parse(item?.note as any);
          return `Success - "${note.name}"(${note.id})`;
        case ACTIVITY_SUBTYPE.SELL_CHARACTER:
          return `Sell character #${item.asset}`;
        case ACTIVITY_SUBTYPE.SELL_EQUIPMENT:
          return `Sell equipment #${item.asset}`;
        case ACTIVITY_SUBTYPE.SELL_BADGE:
          return `Sell badge ${item.asset}`;
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_HP:
          return "Receive HP from admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_SGT:
          return "Receive FLKZ from admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_SRT:
          return "Receive EP from admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_CHARACTER:
          return "Receive Character from admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_EQUIPMENT:
          return "Receive Equipment from admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_BADGE:
          return "Receive Badge from admins";
        case ACTIVITY_SUBTYPE.REWARD_PAYMENT_BY_MISSION_SIGNUP_FOR_TOOTHREE:
          return "Referral Mission 1";
        case ACTIVITY_SUBTYPE.REWARD_PAYMENT_BY_MISSION_SIGNUP_FOR_TOOMICS:
          return "Referral Mission 2";
        case ACTIVITY_SUBTYPE.REWARD_PAYMENT_BY_MISSION_FIRST_EARNING:
          return "Referral Mission 3";
        default:
          return <div className="text-main">{lang["button/sell"]}</div>;
      }
    } else {
      switch (item.subType) {
        case ACTIVITY_SUBTYPE.BUY_CHARACTER:
          return `Buy character #${item.asset}`;
        case ACTIVITY_SUBTYPE.BUY_EQUIPMENT:
          return `Buy equipment #${item.asset}`;
        case ACTIVITY_SUBTYPE.BUY_BADGE:
          return `Buy badge ${item.asset}`;
        case ACTIVITY_SUBTYPE.MINT_NEW_CHARACTER:
          return `Mint a new character #${item.asset}`;
        case ACTIVITY_SUBTYPE.UPGRADE_EQUIPMENT:
          return `Upgrade equipment #${item.asset}`;
        case ACTIVITY_SUBTYPE.CLAIM_BADGE:
          return `Claim badge ${item.asset}`;
        case ACTIVITY_SUBTYPE.OPEN_GIFT_BOX:
          return "Open gift box";
        case ACTIVITY_SUBTYPE.LEVEL_UP:
          return `Level up character #${item.asset}`;
        case ACTIVITY_SUBTYPE.REFILL_STAMINA:
          return "Refill stamina";
        case ACTIVITY_SUBTYPE.REFILL_HP:
          return "Refill HP";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_HP:
          return "Deduct HP by admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_SGT:
          return "Deduct FLKZ by admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_SRT:
          return "Deduct EP by admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_CHARACTER:
          return "Deduct Character by admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_EQUIPMENT:
          return "Deduct Equipment by admins";
        case ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_BADGE:
          return "Deduct Badge by admins";
        case ACTIVITY_SUBTYPE.WITHDRAW_TOKEN:
          return "Withdraw Token";
        case ACTIVITY_SUBTYPE.WEBTOON_BUY_EPISODE:
          return item.note;
        default:
          break;
      }
    }
  };

  const getAsset = useCallback((item?: TUserActivities) => {
    if (!item) return "";
    switch (item.subType) {
      case ACTIVITY_SUBTYPE.BUY_CHARACTER:
      case ACTIVITY_SUBTYPE.SELL_CHARACTER:
      case ACTIVITY_SUBTYPE.MINT_NEW_CHARACTER:
      case ACTIVITY_SUBTYPE.READ_TO_EARN:
      case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_CHARACTER:
        return `Character #${item.asset}`;

      case ACTIVITY_SUBTYPE.BUY_EQUIPMENT:
      case ACTIVITY_SUBTYPE.SELL_EQUIPMENT:
      case ACTIVITY_SUBTYPE.UPGRADE_EQUIPMENT:
      case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_EQUIPMENT:
        return `Equipment #${item.asset}`;

      case ACTIVITY_SUBTYPE.BUY_BADGE:
      case ACTIVITY_SUBTYPE.SELL_BADGE:
      case ACTIVITY_SUBTYPE.CLAIM_BADGE:
      case ACTIVITY_SUBTYPE.ADMIN_REQUEST_PAYMENT_BADGE:
        return `Badge ${item.asset}`;

      default:
        break;
    }
  }, []);

  const getReadingTime = useCallback((item?: TUserActivities) => {
    if (!item) return "-";
    if (item.subType === ACTIVITY_SUBTYPE.READ_TO_EARN) {
      return formatReadingTimeRequired(new BigNumber(item.describe?.readingTime || "0").toNumber());
    } else {
      return "-";
    }
  }, []);

  const getRewardEarned = useCallback((item?: TUserActivities) => {
    if (!item) return "-";
    if (new BigNumber(item.rewardEarned).isZero()) return "-";
    return `${item.rewardEarned} ${item.tokenType}`;
  }, []);

  const renderColumn = useCallback((): IColumn<TUserActivities>[] => {
    switch (tabActivity) {
      case "0":
        return [
          {
            title: "Partner",
            render: (_, item) => getPartner(item),
          },
          {
            title: lang["profile/action"] || "",
            render: (_, item) => getAction(item),
          },
          {
            title: lang["profile/asset"] || "",
            render: (_, item) => getAsset(item),
          },
          {
            title: lang["profile/reading-time"] || "",
            render: (_, item) => getReadingTime(item),
          },
          {
            title: lang["profile/reward-earned"] || "",
            render: (_, item) => getRewardEarned(item),
          },
        ];

      case "1": {
        return [
          {
            title: lang["profile/action"] || "",
            render: (_, item) => getAction(item),
          },
          {
            title: lang["profile/amount"] || "",
            dataIndex: "rewardEarned",
            render: (text) => {
              return <>{text}</>;
            },
          },
        ];
      }

      default:
        return [];
    }
  }, [getAsset, getReadingTime, getRewardEarned, lang, tabActivity]);

  const columns: IColumn<TUserActivities>[] = [
    {
      title: lang["profile/time"] || "",
      dataIndex: "date",
      width: "200px",
      render: (text) => moment(text as string).format("MM/DD/YYYY HH:mm:ss"),
    },
    ...renderColumn(),
  ];

  const handleChangePage = useCallback(
    (page: number) => {
      dispatch(
        profileActions.handleProfileChangeFilter({
          ...filters,
          page,
        }),
      );
    },
    [dispatch, filters],
  );

  const handleChangeItemPerPage = useCallback(
    (size: number, page: number) => {
      dispatch(
        profileActions.handleProfileChangeFilter({
          ...filters,
          page,
          take: size,
        }),
      );
    },
    [filters, dispatch],
  );

  useEffect(() => {
    getUserActivities({
      page: filters.page,
      limit: filters.take,
      startDate: myActivitiesFilter.from.toString(),
      endDate: myActivitiesFilter.to.toString(),
      type: tabActivity === "0" ? "earning" : "spending",
      nftId,
    });
  }, [
    filters.page,
    filters.take,
    getUserActivities,
    myActivitiesFilter.from,
    myActivitiesFilter.to,
    tabActivity,
    nftId,
  ]);

  return (
    <>
      {!nftId ? (
        <Panel isShadow={false} className={cn("py-6 px-4 lg:px-8", className)}>
          <div className="text-h6 font-semibold dark:text-white">
            {lang["profile/my-activities"]}
          </div>
          <hr className="dark:border-white/10" />
          <MyActivitiesFilters />
          <div className="w-full overflow-auto relative">
            <Table
              columns={columns}
              data={tabActivity === "0" ? earningList : spendingList}
              displayIndexNumber
              handleChangePage={handleChangePage}
              filter={{
                ...filters,
                size: filters.take,
                total: totalRowsActivities,
              }}
              handleChangeItemPerPage={handleChangeItemPerPage}
            />
          </div>
        </Panel>
      ) : (
        <>
          <MyActivitiesFilters />
          <div className="w-full overflow-auto relative">
            <Table
              columns={columns}
              data={tabActivity === "0" ? earningList : spendingList}
              displayIndexNumber
              handleChangePage={handleChangePage}
              filter={{
                ...filters,
                size: filters.take,
                total: totalRowsActivities,
              }}
              handleChangeItemPerPage={handleChangeItemPerPage}
            />
          </div>
        </>
      )}
    </>
  );
};

export default MyActivitiesPanel;
