"use client";

import ComputerIcon from "@/public/icons/computer.svg";
import Iphone01Icon from "@/public/icons/iphone-01.svg";

import SectionGrid from "../components/SectionGrid";
import AppPagination from "@/components/common/AppPagination";
import { useCallback, useLayoutEffect, useState } from "react";
import { IDevice } from "@/stores/auth/AuthService.type";
import { AuthService } from "@/stores/auth/AuthService";
import { formatDate } from "@/utils/formatDate";
import useManageAccount from "../hooks/useManageAccount";
import { useTranslations } from "next-intl";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { authActions } from "@/stores/auth/authSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { useRouter } from "next/navigation";

const ManageDevices = () => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { logoutDevice } = useManageAccount();
  const [devices, setDevices] = useState<IDevice[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);
  const [totalPage, setTotalPage] = useState(0);

  const fetchDevices = useCallback(async () => {
    const params = {
      page,
      limit,
    };
    const res = await AuthService.getDevices(params);
    const data = res.data.data;
    setTotal(data.total);
    setTotalPage(data.totalPages);
    setDevices(data.data);
  }, [limit, page]);

  const handleLogoutDevice = useCallback(
    (uuid: string) => {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm",
          propsState: {
            title: t("manage-account.device-logout-title"),
            description: t("manage-account.device-logout-desc"),
            confirmText: t("log-out.log-out"),
            onCloseHandler: () => {
              dispatch(modalSliceActions.shiftFromQueue());
            },
            onConfirmHandler: async () => {
              try {
                await logoutDevice({ uuid });
              } finally {
                dispatch(
                  authActions.logout({
                    showSignBackInModal: true,
                  })
                );
                dispatch(contentWatchedActions.resetContentWatched());
                dispatch(modalSliceActions.shiftFromQueue());
                router.push("/");
              }
            },
          },
        })
      );
    },
    [dispatch, logoutDevice, t, router]
  );

  useLayoutEffect(() => {
    fetchDevices();
  }, [fetchDevices, limit, page]);

  return (
    <SectionGrid title={t("manage-account.manage-devices")}>
      <div className="flex flex-col gap-5 w-full">
        <div className="flex flex-col gap-[5px]">
          <div className="text-base font-medium text-primary2 dark:text-white">
            {t("manage-account.number-signin-device", {
              number: total,
            })}
          </div>
          <div className="text-tiny leading-[130%] text-secondary/60 font-medium dark:text-neutral-gray8/60">
            {t("manage-account.number-signin-device-note")}
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          {devices.map((device, index) => (
            <DeviceItem
              key={index}
              {...device}
              logoutDevice={(uuid) => handleLogoutDevice(uuid)}
            />
          ))}
        </div>
        <AppPagination
          className="mx-auto flex-wrap"
          defaultPage={page}
          count={totalPage}
          onPageChange={setPage}
        />
      </div>
    </SectionGrid>
  );
};

export default ManageDevices;

interface DeviceItemProps extends IDevice {
  logoutDevice?: (uuid: string) => void;
}
const DeviceItem = ({ logoutDevice, ...data }: DeviceItemProps) => {
  const t = useTranslations("common");
  const {
    browser,
    os,
    ipAddress,
    platform,
    updatedAt: date,
    uuid,
  } = data || {};
  const isCurrent = false;
  const locale = "Seoul, South Korea";
  const renderDevice = () => {
    return isCurrent ? (
      <div className="text-sm font-bold text-primary2 ml-auto whitespace-nowrap dark:text-white">
        {t("manage-account.current")}
      </div>
    ) : (
      <div
        className="text-sm font-bold text-primary cursor-pointer ml-auto whitespace-nowrap "
        onClick={logoutDevice?.bind(null, uuid)}
      >
        {t("log-out.log-out")}
      </div>
    );
  };
  return (
    <div className="flex flex-row justify-between items-start gap-5 px-5 py-4 border border-secondary/18 rounded-lg dark:border-neutral-gray8/16">
      <span className="block md:hidden">
        {platform === "pc" ? (
          <ComputerIcon className="text-primary2 dark:text-white" />
        ) : (
          <Iphone01Icon className="text-primary2 dark:text-white" />
        )}
      </span>
      <div className="flex flex-col md:flex-row justify-between items-center gap-2.5 w-full">
        <div className="flex flex-row items-center gap-2.5 w-full">
          <span className="hidden md:block">
            {platform === "pc" ? (
              <ComputerIcon className="text-primary2 dark:text-white" />
            ) : (
              <Iphone01Icon className="text-primary2 dark:text-white" />
            )}
          </span>
          <div className="flex flex-col">
            <div className="text-sm font-bold text-primary2 dark:text-white">
              {os}
            </div>
            <div className="text-sm leading-5 text-secondary/60 dark:text-neutral-gray8/60">
              {browser}
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full">
          <div className="text-sm leading-5 text-primary2 dark:text-white">
            {locale}
          </div>
          <div className="text-sm leading-5 text-secondary/60 dark:text-neutral-gray8/60">
            {ipAddress}
          </div>
        </div>
        <div className="text-sm leading-5 text-primary2 w-full dark:text-white">
          {formatDate(date, "MMM D, YYYY h:mm A")}
        </div>
        {renderDevice()}
      </div>
    </div>
  );
};