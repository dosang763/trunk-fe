import cn from "classnames";
import moment from "moment";
import React, { useCallback, useContext, useMemo } from "react";
import AppContext from "../contexts/AppContext";
import { profileActions } from "../features/profile/profileSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { Input } from "./bases/Input";

type TTab = "0" | "1";

export type TDatePicker = {
  minValue: number;
  minDate: string;
  maxValue: number;
  maxDate: string;
};

const MyActivitiesFilters = () => {
  const {
    myProfile: { myActivitiesFilter, tabActivity, filters },
  } = useAppSelector((state) => state.profile);

  const dispatch = useAppDispatch();

  const { lang } = useContext(AppContext).state;

  const activitiesOptions = [
    {
      label: lang["profile/earning"],
      value: "0",
    },
    {
      label: lang["profile/spending"],
      value: "1",
    },
  ];

  const handleClickActivityOption = useCallback(
    (act: "0" | "1") => {
      dispatch(profileActions.setTabActivity(act));
      dispatch(
        profileActions.handleProfileChangeFilter({
          ...filters,
          page: 1,
        }),
      );
    },
    [dispatch, filters],
  );

  const fromDatePicker: TDatePicker = useMemo(() => {
    return {
      minValue: moment("0000-01-01").valueOf(),
      minDate: moment("0000-01-01").format("YYYY-MM-DD"),
      maxValue: moment(myActivitiesFilter.to).valueOf(),
      maxDate: moment(myActivitiesFilter.to).format("YYYY-MM-DD"),
    };
  }, [myActivitiesFilter]);

  const toDatePicker: TDatePicker = useMemo(() => {
    return {
      minValue: moment(myActivitiesFilter.from).valueOf(),
      minDate: moment(myActivitiesFilter.from).format("YYYY-MM-DD"),
      maxValue: moment().valueOf(),
      maxDate: moment().format("YYYY-MM-DD"),
    };
  }, [myActivitiesFilter]);

  const handleChangeDate = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, key: "from" | "to") => {
      dispatch(
        profileActions.setActivityFilter({
          ...myActivitiesFilter,
          [key]: e.target.value,
        }),
      );
    },
    [dispatch, myActivitiesFilter],
  );

  const handleBlurDate = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, key: "from" | "to", picker: TDatePicker) => {
      if (moment(e.target.value).valueOf() > picker.maxValue) {
        dispatch(
          profileActions.setActivityFilter({
            ...myActivitiesFilter,
            [key]: picker.maxDate,
          }),
        );
        return;
      }

      if (moment(e.target.value).valueOf() < picker.minValue) {
        dispatch(
          profileActions.setActivityFilter({
            ...myActivitiesFilter,
            [key]: picker.minDate,
          }),
        );
        return;
      }

      if (isNaN(moment(e.target.value).valueOf())) {
        dispatch(
          profileActions.setActivityFilter({
            ...myActivitiesFilter,
            [key]: moment().format("YYYY-MM-DD"),
          }),
        );
        return;
      }

      dispatch(
        profileActions.setActivityFilter({
          ...myActivitiesFilter,
          [key]: e.target.value,
        }),
      );
    },
    [dispatch, myActivitiesFilter],
  );

  return (
    <div
      className={cn(
        "py-6 flex flex-col justify-start items-stretch",
        "lg:flex-row lg:justify-between lg:items-center",
        "gap-4 lg:gap-0",
      )}
    >
      <div className="grid grid-cols-2 lg:flex lg:flex-row gap-3">
        {activitiesOptions.map((item, index) => {
          return (
            <div
              className={cn(
                "py-2 px-[18px] rounded-lg text-caption-3 cursor-pointer",
                "transition-colors text-center",
                tabActivity === item.value
                  ? "bg-secondary-3 text-white"
                  : "bg-gray-f1 dark:bg-[#4E5156] text-black/50 dark:text-[#898989]",
              )}
              key={index}
              onClick={() => {
                handleClickActivityOption(item.value as TTab);
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
      <div className="flex gap-x-1 text-right">
        <Input
          type="date"
          className="input-sm input-border cursor-pointer input-date !text-sm lg:!text-base w-full lg:w-auto"
          value={myActivitiesFilter.from}
          onChange={(e) => handleChangeDate(e, "from")}
          onBlur={(e) => handleBlurDate(e, "from", fromDatePicker)}
          min={fromDatePicker.minDate}
          max={fromDatePicker.maxDate}
        />
        <div className="mx-1 min-w-[10px] w-[10px] h-[2px] bg-gray-d9 my-auto"></div>
        <Input
          type="date"
          className="input-sm input-border cursor-pointer input-date !text-sm lg:!text-base w-full lg:w-auto"
          value={myActivitiesFilter.to}
          onChange={(e) => handleChangeDate(e, "to")}
          onBlur={(e) => handleBlurDate(e, "to", toDatePicker)}
          min={toDatePicker.minDate}
          max={toDatePicker.maxDate}
        />
      </div>
    </div>
  );
};

export default MyActivitiesFilters;
