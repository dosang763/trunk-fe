import cn from "classnames";
import { useCallback, useContext, useEffect, useState } from "react";
import { TChartTypeFilter } from "../classes/Referral";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { referralActions } from "../features/referral/referralSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import useCopyClipboard from "../hooks/useCopyToClipboard";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import referralApi from "../services/query/endpoints/referral";
import { convertMissionName, convertNumbertoDate } from "../utils/common";
import { formatIntBalance, shortenString } from "../utils/format";
import LineChartComponent from "./LineChartComponent";
import { Button } from "./bases/Button";
import SelectBox from "./bases/SelectBox";
import Tooltip from "./bases/Tooltip";
import Panel from "./commons/Panel";
import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";
import TooltipIcon from "./icons/TooltipIcon";
import MissionTooltip from "./modals/MissionTooltip";
import ReferralLinkTooltip from "./modals/ReferralLinkTooltIp";
import ArrowCaretLeftIcon from "./icons/ArrowCaretLeftIcon";
import ArrowCaretRightIcon from "./icons/ArrowCaretRightIcon";
import moment from "moment";

type Props = {
  className?: string;
};

const ReferralLinkPanel = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((state) => state.accessibility);
  const {
    listReferral,
    listRefSelectBox,
    ref,
    missionStatistics,
    listMissionReward,
    tabAnalyticsChart,
    chartAnalytics,
  } = useAppSelector((state) => state.referral);
  const { lang } = useContext(AppContext).state;
  const [isMobile] = useWindowResizeMobile(1024);
  const [isCopy, staticCopy] = useCopyClipboard();

  const [getListReferral] = referralApi.useLazyGetListReferralQuery();
  const [getListMission] = referralApi.useLazyGetListMissionQuery();
  const [getRewardEarned] = referralApi.useLazyGetRewardEarnedQuery();
  const [getChartStatistics] = referralApi.useLazyGetChartStatisticsQuery();
  const currentDay = moment();
  const [tabSlected, setTabSelected] = useState("weekly");
  const [startDate, setStartDate] = useState(moment(currentDay).startOf("week"));
  const [endDate, setEndDate] = useState(moment(currentDay).endOf("week"));
  const [labelChart, setLabelChart] = useState<any>("");
  const [week, setWeek] = useState(moment(currentDay).week());
  const [year, setYear] = useState(moment(currentDay).year());

  const handleChangeRef = useCallback(
    (value: string) => {
      dispatch(referralActions.setRef(value));
    },
    [dispatch],
  );

  const handleClickAddReferral = useCallback(() => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/referral-code", propsState: {} }));
  }, [dispatch]);

  const handleChangeTabAnalytics = useCallback(
    (tab: TChartTypeFilter) => {
      setTabSelected(tab);
      dispatch(referralActions.setTabAnalyticsChart(tab));
    },
    [dispatch],
  );

  useEffect(() => {
    if (tabSlected === "weekly") {
      setStartDate(moment(currentDay).startOf("week"));
      setEndDate(moment(currentDay).endOf("week"));
      setLabelChart("Week: " + moment(currentDay).week() + " of " + moment(currentDay).year());
      setWeek(moment(currentDay).week());
    }
    if (tabSlected === "monthly") {
      const year = moment().year();
      setStartDate(moment().startOf("year"));
      setEndDate(moment().endOf("year"));
      setLabelChart(year);
    }
  }, [tabSlected]);

  const handleFetchChartStatistics = (type: "prev" | "next") => {
    if (tabSlected === "weekly") {
      if (type === "prev") {
        const newStartDate = startDate.subtract(1, "week");
        const newEndDate = endDate.subtract(1, "week");
        setStartDate(newStartDate);
        setEndDate(newEndDate);
        setLabelChart(
          "Week: " + moment(newStartDate).week() + " of " + moment(newStartDate).year(),
        );
        setWeek(moment(newStartDate).week());
      }
      if (type === "next") {
        const newStartDate = startDate.add(1, "week");
        const newEndDate = endDate.add(1, "week");
        setStartDate(newStartDate);
        setEndDate(newEndDate);
        setLabelChart(
          "Week: " + moment(newStartDate).week() + " of " + moment(newStartDate).year(),
        );
        setWeek(moment(newStartDate).week());
      }
    }
    if (tabSlected === "monthly") {
      if (type === "prev") {
        const newStartDate = moment(startDate).subtract(1, "year").startOf("year");
        const newEndDate = moment(startDate).subtract(1, "year").endOf("year");
        const prevYear = newStartDate.year();
        setStartDate(newStartDate);
        setEndDate(newEndDate);
        setLabelChart(prevYear);
      }
      if (type === "next") {
        const newStartDate = moment(endDate).add(1, "year").startOf("year");
        const newEndDate = moment(endDate).add(1, "year").endOf("year");
        const nextYear = newStartDate.year();
        setStartDate(newStartDate);
        setEndDate(newEndDate);
        setLabelChart(nextYear);
      }
    }
  };

  useEffect(() => {
    getListReferral(undefined);
    getListMission(undefined);
    getRewardEarned({ ref });
    getChartStatistics({
      type: tabAnalyticsChart,
      ref,
      startDate: startDate.format("YYYY-MM-DD"),
      endDate: endDate.format("YYYY-MM-DD"),
    });
  }, []);

  useEffect(() => {
    getRewardEarned({ ref });
    getChartStatistics({
      type: tabAnalyticsChart,
      ref,
      startDate: startDate.format("YYYY-MM-DD"),
      endDate: endDate.format("YYYY-MM-DD"),
    });
  }, [ref]);

  useEffect(() => {
    getChartStatistics({
      type: tabAnalyticsChart,
      ref,
      startDate: startDate.format("YYYY-MM-DD"),
      endDate: endDate.format("YYYY-MM-DD"),
    });
  }, [startDate, week]);

  return (
    <Panel isShadow={false} className={cn("py-6 px-4 lg:px-8 text-[14px]", className)}>
      <div className="lg:grid lg:grid-cols-[6fr_1fr] lg:gap-3">
        <div className="w-full flex items-center justify-between">
          <div className="!text-h6 font-semibold dark:text-white">
            {lang["profile/referral-link"]}
          </div>
          <div className="flex items-center gap-1 text-black/50 dark:text-white/50 font-semibold">
            <ReferralLinkTooltip>
              <TooltipIcon fill={theme === "light" ? "black" : "white"} />
            </ReferralLinkTooltip>
            Tip
          </div>
        </div>
        {!isMobile && (
          <Button className="btn outlined-primary !text-[16px]" onClick={handleClickAddReferral}>
            {lang["profile/btn-add-referral"]}
          </Button>
        )}
      </div>
      <div className="grid grid-cols-[6fr_1fr] gap-3 my-[15px]">
        {listReferral.map((item, index) => {
          return (
            <>
              <div
                key={`referralLink ${index}`}
                className="w-full px-[20px] flex items-center gap-8 rounded-[10px] bg-black/5 dark:bg-white/5 min-h-[40px]"
              >
                {!isMobile && (
                  <div className="font-normal text-black/50 dark:text-white/50">
                    {lang["profile/referral-link"]}
                  </div>
                )}
                <div className=" font-semibold text-black dark:text-white/90">{item}</div>
              </div>
              <Tooltip
                message={isCopy ? "Copied!" : "Copy to clipboard"}
                className="whitespace-nowrap"
                positionY="center"
              >
                <Button
                  className="w-full btn contained-primary !text-[16px]"
                  onClick={() => staticCopy(item || "")}
                >
                  {lang["button/copy"]}
                </Button>
              </Tooltip>
            </>
          );
        })}
      </div>
      {isMobile && (
        <Button
          className="w-full btn outlined-primary !text-[16px]"
          onClick={handleClickAddReferral}
        >
          {lang["profile/btn-add-referral"]}
        </Button>
      )}
      <div className="flex flex-col items-center justify-center gap-6 lg:!grid lg:grid-cols-3 border-dashed border-black/30 dark:border-white/30 lg:border-t-[1px]">
        <div className="w-full col-span-3 mt-[15px]">
          <SelectBox
            options={listRefSelectBox}
            defaultValue={ref}
            disabled={listRefSelectBox.length <= 1}
            customClassName="w-full"
            onChange={(value) => handleChangeRef(value as string)}
          />
        </div>
        <div className="w-full h-full px-[20px] py-[15px] flex flex-col border-solid border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="w-full pb-[15px] flex flex-col items-center justify-start  gap-[20px]">
            <div className="w-full font-normal text-black/70 dark:text-white/70 text-left">
              {lang["profile/rewards-earned"]}
            </div>
            <div className="w-full flex items-center justify-between font-semibold text-black dark:text-white/90">
              <div className="flex items-center">
                <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                  <SRTIcon />
                </div>
                EP
              </div>
              {shortenString({
                str: formatIntBalance(missionStatistics?.earning.EP, 3),
                maxLength: 30,
              })}
            </div>
            <div className="w-full flex items-center justify-between font-semibold text-black dark:text-white/90">
              <div className="flex items-center">
                <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                  <SGTIcon />
                </div>
                FLKZ
              </div>
              {shortenString({
                str: formatIntBalance(missionStatistics?.earning.FLKZ, 3),
                maxLength: 30,
              })}
            </div>
          </div>
          <div className="w-full border-t-[1px] border-black/10 dark:border-white/10 pt-[20px] flex flex-col gap-[20px]">
            <div className="flex items-center justify-between">
              <div className="text-black/70 dark:text-white/70 font-normal">
                {lang["profile/label-click"]}
              </div>
              <div className="text-black dark:text-white/90 font-semibold">
                {missionStatistics?.clickCount.views}
              </div>
            </div>
            {missionStatistics &&
              Object.keys(missionStatistics.misionCount).map((key, index) => {
                return (
                  <div
                    key={`missionProgress ${index}`}
                    className="flex items-center justify-between"
                  >
                    <div className="text-black/70 dark:text-white/70 font-normal">
                      {lang["profile/mission"]} {index + 1}
                    </div>
                    <div className="text-black dark:text-white/90 font-semibold">
                      {missionStatistics.misionCount[key]}(
                      {Number(missionStatistics.clickCount.views) !== 0
                        ? index === 0
                          ? formatIntBalance(
                              (Number(missionStatistics.misionCount[key]) /
                                Number(missionStatistics.clickCount.views)) *
                                100,
                              2,
                            )
                          : Number(
                                missionStatistics.misionCount[
                                  Object.keys(missionStatistics.misionCount)[index - 1]
                                ],
                              ) !== 0
                            ? formatIntBalance(
                                (Number(missionStatistics.misionCount[key]) /
                                  Number(
                                    missionStatistics.misionCount[
                                      Object.keys(missionStatistics.misionCount)[index - 1]
                                    ],
                                  )) *
                                  100,
                                2,
                              )
                            : 0
                        : 0}
                      % )
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        <div className="w-full h-full px-[20px] py-[15px] flex flex-col gap-[15px] border-solid border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="w-full flex items-center justify-between">
            <div className="w-full font-normal text-black/70 dark:text-white/70 text-left">
              {lang["profile/mission"]}
            </div>
            <div className="flex items-center gap-1 text-black/50 dark:text-white/50 font-semibold">
              <MissionTooltip>
                <TooltipIcon fill={theme === "light" ? "black" : "white"} />
              </MissionTooltip>
              Tip
            </div>
          </div>
          {listMissionReward.map((item, index) => {
            return (
              <div key={`missionReward ${index}`} className="flex items-center justify-between">
                <div className="text-black/70 dark:text-white/70 font-normal">
                  {index + 1}.{convertMissionName(item.mission)}
                </div>
                <div className="text-black dark:text-white/90 font-semibold">
                  {item.reward} {item.token === "0" ? "EP" : "FLKZ"}
                </div>
              </div>
            );
          })}
        </div>
        <div className="w-full h-full px-[20px] py-[15px] flex flex-col gap-[15px] border-solid border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="w-full flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
            <div className="w-full lg:w-fit font-normal text-black/70 dark:text-white/70 text-left">
              {lang["profile/referral-analytics"]}
            </div>
            <div className="w-full lg:w-fit flex items-center justify-between gap-2">
              <Button
                className={cn("btn w-[50%] lg:w-fit contained-gray text-[12px]", {
                  "!contained-third": tabAnalyticsChart === "weekly",
                })}
                onClick={() => handleChangeTabAnalytics("weekly")}
              >
                {lang["profile/tab-weekly"]}
              </Button>
              <Button
                className={cn("btn w-[50%] lg;:w-fit contained-gray text-[12px]", {
                  "!contained-third": tabAnalyticsChart === "monthly",
                })}
                onClick={() => handleChangeTabAnalytics("monthly")}
              >
                {lang["profile/tab-monthly"]}
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <button
              className="w-7 h-7 border-2 border-black/10 dark:border-white/10 rounded-[2px] relative"
              onClick={() => handleFetchChartStatistics("prev")}
            >
              <ArrowCaretLeftIcon
                className="fill-black/50 dark:fill-white/50 w-[16px] h-[16px]
                                absolute top-[6px] left-[8px]"
              />
            </button>
            <div className="text-[14px] font-semibold text-black/70 dark:text-white/70">
              {labelChart}
            </div>
            <button
              className="w-7 h-7 border-2 border-black/10 dark:border-white/10 rounded-[2px] relative"
              onClick={() => handleFetchChartStatistics("next")}
            >
              <ArrowCaretRightIcon className="fill-black/50 dark:fill-white/50 w-[16px] h-[16px] absolute top-[6px] left-[8px]" />
            </button>
          </div>
          <LineChartComponent
            chartData={{
              label:
                tabAnalyticsChart === "weekly"
                  ? convertNumbertoDate(chartAnalytics.label)
                  : chartAnalytics.label,
              data: [chartAnalytics.flkz, chartAnalytics.ep],
            }}
            colorStop0={["rgba(255, 29, 29, 0.9)", "rgba(149, 255, 123, 0.9)"]}
            colorStop1={["rgb(255, 29, 29, 0)", "rgba(149, 255, 123, 0)"]}
            borderColor={["rgba(255, 29, 29, 0.8)", "rgba(149, 255, 123, 0.8)"]}
          />
        </div>
      </div>
    </Panel>
  );
};

export default ReferralLinkPanel;
