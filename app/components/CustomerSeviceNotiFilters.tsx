import React, { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import moment from "moment";
import { Input } from "./bases/Input";
import { customerServiceAction } from "../features/profile/customerServiceSlice";
import classNames from "classnames";

type TDatePicker = {
  minValue: number;
  minDate: string;
  maxValue: number;
  maxDate: string;
};
function CustomerSeviceNotiFilters() {
  const {
    notification: { myActivitiesFilter },
  } = useAppSelector((state) => state.customerService);
  const dispatch = useAppDispatch();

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
        customerServiceAction.setActivityFilter({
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
          customerServiceAction.setActivityFilter({
            ...myActivitiesFilter,
            [key]: picker.maxDate,
          }),
        );
        return;
      }

      if (moment(e.target.value).valueOf() < picker.minValue) {
        dispatch(
          customerServiceAction.setActivityFilter({
            ...myActivitiesFilter,
            [key]: picker.minDate,
          }),
        );
        return;
      }

      if (isNaN(moment(e.target.value).valueOf())) {
        dispatch(
          customerServiceAction.setActivityFilter({
            ...myActivitiesFilter,
            [key]: moment().format("YYYY-MM-DD"),
          }),
        );
        return;
      }

      dispatch(
        customerServiceAction.setActivityFilter({
          ...myActivitiesFilter,
          [key]: e.target.value,
        }),
      );
    },
    [dispatch, myActivitiesFilter],
  );
  return (
    <div
      className={classNames(
        "py-6 flex flex-col justify-start items-stretch",
        "lg:flex-row lg:justify-between lg:items-center",
        "gap-4 lg:gap-0",
      )}
    >
      <div className="flex flex-row -ml-3" />
      <div className="flex gap-x-1 text-right">
        <Input
          type="date"
          id="date-to"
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
}

export default CustomerSeviceNotiFilters;
