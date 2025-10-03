"use client";

import AppTable, { IColumn } from "@/components/common/AppTable";
import useSubscription from "@/hooks/useSubscription";
import { IHistorySubscription } from "@/services/subscription/SubscriptionService.type";
import { formatDate } from "@/utils/formatDate";
import classNames from "classnames";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

const PaymentHistoryTable = () => {
  const t = useTranslations("common");
  const {
    historySubscriptions,
    page,
    limit,
    total,
    setPage,
    getPaymentHistory,
  } = useSubscription();
  useEffect(() => {
    getPaymentHistory();
  }, [getPaymentHistory]);

  const getStatusText = (status: string) => {
    switch (status) {
      case "success":
        return t("subscribed");
      case "cancelled":
        return t("cancelled");
      default:
        return t("pending");
    }
  };

  const columns: Array<IColumn<IHistorySubscription>> = [
    {
      title: t("manage-subscription.subscription-period"),
      key: "status",
      rowProps: {
        className: "min-w-[300px] max-w-[300px] truncate ",
      },
      render(_, rowData) {
        const startDate = formatDate(
          dayjs(Number(rowData.subscription.startedAt)).toISOString(),
          "MMM D, YYYY"
        );
        const endDate = formatDate(
          dayjs(Number(rowData.subscription.expiresAt)).toISOString(),
          "MMM D, YYYY"
        );
        const now = Date.now();
        const isActive = Number(rowData.subscription.expiresAt) > now;

        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            {isActive && (
              <span
                className={classNames(`text-[#F44336] font-medium capitalize`)}
              >
                {t("manage-subscription.active")}
              </span>
            )}
            <span className="text-secondary/60 dark:text-neutral-gray8/60">
              {`${startDate} ~ ${endDate}`}
            </span>
          </div>
        );
      },
      headerProps: {
        className: "dark:text-neutral-gray8/60",
      },
    },
    {
      title: t("manage-subscription.plan"),
      key: "id",
      rowProps: {
        className: "min-w-[470px] max-w-[470px] truncate",
      },
      render(_, rowData) {
        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5 capitalize">
            <span className="font-bold dark:text-white">
              {rowData.subscription.subscriptionPlan.duration}-
              {t("modal-subscription.month")} (
              {rowData.subscription.subscriptionPlan.subheader}{" "}
              {t("modal-subscription.months")})
            </span>
            {/* <span className="dark:text-white">
              ${formatSmartNumber(rowData.amount)} / {rowData.method}
            </span> */}
            {/* <span className="text-secondary/60">Next Billing Date</span> */}
          </div>
        );
      },
      headerProps: {
        className: "dark:text-neutral-gray8/60",
      },
    },
    {
      title: t("manage-subscription.status"),
      key: "status",
      rowProps: {
        className: "min-w-[130px] max-w-[130px] truncate ",
      },
      render(_, rowData) {
        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            <span
              className={classNames(`text-[#5FCF64] font-medium capitalize`, {
                "text-[#F44336]": rowData.status === "cancelled",
              })}
            >
              {getStatusText(rowData.status)}
            </span>
          </div>
        );
      },
      headerProps: {
        className: "dark:text-neutral-gray8/60",
      },
    },
  ];

  return (
    <AppTable
      columns={columns}
      data={historySubscriptions}
      currentPage={page}
      onPageChange={setPage}
      itemsPerPage={limit}
      totalItems={total}
    />
  );
};

export default PaymentHistoryTable;
