"use client";

import AppTable, { IColumn } from "@/components/common/AppTable";
import { PaymentStatus } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import { useListenCancelRefundPayment } from "@/hooks/useListenCancelRefundPayment";
import {
  IResponsePayment,
  useListenPaymentCompleted,
} from "@/hooks/useListenPaymentCompleted";
import useSubscription from "@/hooks/useSubscription";
import { IHistorySubscription } from "@/services/subscription/SubscriptionService.type";
import { formatDate } from "@/utils/formatDate";
import classNames from "classnames";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

const PaymentHistoryTable = () => {
  const t = useTranslations("common");
  const { profile } = useAuth();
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

  useListenCancelRefundPayment((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getPaymentHistory();
    }
  });

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getPaymentHistory();
    }
  });

  const getStatusText = (status: PaymentStatus) => {
    switch (status) {
      case PaymentStatus.SUCCESS:
        return t("subscribed");
      case PaymentStatus.CANCELLED:
        return t("cancelled");
      case PaymentStatus.REFUNDED:
        return t("refunded");
      default:
        return t("pending");
    }
  };

  const columns: Array<IColumn<IHistorySubscription>> = [
    {
      title: t("manage-subscription.subscription-period"),
      key: "status",
      rowProps: {
        className: "truncate",
      },
      render(_, rowData) {
        const startDate =
          rowData.startSubscriptionPeriod &&
          formatDate(
            dayjs(Number(rowData.startSubscriptionPeriod)).toISOString(),
            "MMM D, YYYY"
          );
        const endDate =
          rowData.endSubscriptionPeriod &&
          formatDate(
            dayjs(Number(rowData.endSubscriptionPeriod)).toISOString(),
            "MMM D, YYYY"
          );
        const now = Date.now();
        const isActive = Number(rowData.subscription.expiresAt) > now;

        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            {isActive && (
              <span
                className={classNames(`text-primary font-medium capitalize`)}
              >
                {t("manage-subscription.active")}
              </span>
            )}
            <span className="text-secondary/60 dark:text-neutral-gray8/60">
              {rowData.startSubscriptionPeriod &&
                rowData.endSubscriptionPeriod &&
                `${startDate} ~ ${endDate}`}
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
        className: "w-[470px] truncate",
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
        className: "w-[130px] truncate ",
      },
      render(_, rowData) {
        return (
          <div className="flex flex-col items-start gap-1 text-sm leading-5">
            <span
              className={classNames(`text-primary font-[400] capitalize`, {
                "text-text-safe !font-medium":
                  rowData.status === PaymentStatus.SUCCESS,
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
    <>
      <div className="hidden sm:block">
        <AppTable
          columns={columns}
          data={historySubscriptions}
          currentPage={page}
          onPageChange={setPage}
          itemsPerPage={limit}
          totalItems={total}
        />
      </div>

      <div className="block sm:hidden space-y-4">
        {historySubscriptions.map((rowData) => {
          const startDate =
            rowData.startSubscriptionPeriod &&
            formatDate(
              dayjs(Number(rowData.startSubscriptionPeriod)).toISOString(),
              "MMM D, YYYY"
            );
          const endDate =
            rowData.endSubscriptionPeriod &&
            formatDate(
              dayjs(Number(rowData.endSubscriptionPeriod)).toISOString(),
              "MMM D, YYYY"
            );
          const now = Date.now();
          const isActive = Number(rowData.subscription.expiresAt) > now;

          return (
            <div
              key={rowData.id}
              className="flex flex-col gap-[10px] rounded-[10px] border border-secondary/30 dark:border-neutral-gray8/30 p-[15px] text-[14px]"
            >
              <div className="flex flex-col">
                {isActive && (
                  <span
                    className={classNames(
                      `text-primary font-medium capitalize`
                    )}
                  >
                    {t("manage-subscription.active")}
                  </span>
                )}
                <span className="text-secondary/60 dark:text-neutral-gray8/60">
                  {rowData.startSubscriptionPeriod &&
                    rowData.endSubscriptionPeriod &&
                    `${startDate} ~ ${endDate}`}
                </span>
              </div>

              <span className="font-bold dark:text-white">
                {rowData.subscription.subscriptionPlan.duration}-
                {t("modal-subscription.month")} (
                {rowData.subscription.subscriptionPlan.subheader}{" "}
                {t("modal-subscription.months")})
              </span>
              <span
                className={classNames(
                  `text-primary font-[400] capitalize ml-auto`,
                  {
                    "text-text-safe !font-medium":
                      rowData.status === PaymentStatus.SUCCESS,
                  }
                )}
              >
                {getStatusText(rowData.status)}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default PaymentHistoryTable;
