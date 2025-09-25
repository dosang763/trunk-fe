"use client";

import AppTable, { IColumn } from "@/components/common/AppTable";
import useSubscription from "@/hooks/useSubscription";
import { IHistorySubscription } from "@/services/subscription/SubscriptionService.type";
import { formatDate } from "@/utils/formatDate";
import dayjs from "dayjs";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { formatSmartNumber } from "@/utils/FormatNumber";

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

  const columns: Array<IColumn<IHistorySubscription>> = [
    {
      title: t("manage-subscription.subscription-period"),
      key: "status",
      rowProps: {
        className: "min-w-[249px] max-w-[249px] truncate ",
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
        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            <span className="text-primary font-medium">
              {t("manage-subscription.active")}
            </span>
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
        className: "min-w-[249px] max-w-[249px] truncate",
      },
      render(_, rowData) {
        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            <span className="font-bold dark:text-white">
              {rowData.subscription.subscriptionPlan.name}
            </span>
            <span className="dark:text-white">
              ${formatSmartNumber(rowData.amount)} / {rowData.method}
            </span>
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
        className: "min-w-[249px] max-w-[249px] truncate",
      },
      render(_, rowData) {
        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            <span className="font-bold dark:text-white">
              {rowData.subscription.subscriptionPlan.name}
            </span>
            <span className="dark:text-white">
              ${formatSmartNumber(rowData.amount)} / {rowData.method}
            </span>
            {/* <span className="text-secondary/60">Next Billing Date</span> */}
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
