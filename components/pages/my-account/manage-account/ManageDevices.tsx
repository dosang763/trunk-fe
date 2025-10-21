"use client";

import ComputerIcon from "@/public/icons/computer.svg";
import Iphone01Icon from "@/public/icons/iphone-01.svg";

import AppPagination from "@/components/common/AppPagination";
import { AuthService } from "@/stores/auth/AuthService";
import { IDevice } from "@/stores/auth/AuthService.type";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { formatDateByTimestamp } from "@/utils/formatDate";
import { useTranslations } from "next-intl";
import { useCallback, useLayoutEffect, useState } from "react";
import SectionGrid from "../components/SectionGrid";
import useManageAccount from "../hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import { authAsyncActions, EUserLoginMethod } from "@/stores/auth/authSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { useRouter } from "@/i18n/routing";
import classNames from "classnames";
import { STATUS } from "@/constants/enum";

const ManageDevices = () => {
  const { isAuth, profile } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { logoutDevice } = useManageAccount();
  const [devices, setDevices] = useState<IDevice[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const { setLoginInfo } = useAuth();
  const loginMethod = useAppSelector((state) => state.auth.loginInfo.method);
  const isSNS = loginMethod !== "email";
  const router = useRouter();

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
                logoutDevice({ uuid }).then(() => {
                  fetchDevices();
                });
                dispatch(modalSliceActions.shiftFromQueue());
              } catch (error) {
                console.log(error);
              }
            },
          },
        })
      );
    },
    [dispatch, logoutDevice, t, fetchDevices]
  );

  const handleLogout = () => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm",
        propsState: {
          title: t("log-out.log-out"),
          description: t("log-out.log-out-note"),
          confirmText: t("log-out.log-out"),
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: async () => {
            // Set login info with profile email before logout
            if (profile?.email) {
              setLoginInfo({
                method: isSNS ? loginMethod : EUserLoginMethod.NORMAL,
                email: profile.email,
                showSignBackInModal: true,
              });
            }

            // Call logout API first, then clear tokens
            dispatch(
              authAsyncActions.logout({
                showSignBackInModal: true,
              })
            );
            dispatch(contentWatchedActions.resetContentWatched());
            dispatch(modalSliceActions.shiftFromQueue());
            router.push("/");
          },
        },
      })
    );
  };

  useLayoutEffect(() => {
    if (!isAuth) return;
    fetchDevices();
  }, [fetchDevices, limit, page, isAuth]);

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
              logoutDevice={(uuid) => {
                if (device.status == STATUS.ACTIVE) {
                  handleLogoutDevice(uuid);
                } else {
                  return;
                }
              }}
            />
          ))}
        </div>
        {totalPage > 1 && (
          <AppPagination
            className="mx-auto flex-wrap"
            defaultPage={page}
            count={totalPage}
            onPageChange={setPage}
          />
        )}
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
    lastUpdateTimestamp: date,
    uuid,
    city,
    country,
    status,
  } = data || {};
  const renderDevice = () => {
    return (
      <div
        className={classNames(
          "text-sm font-bold text-primary cursor-default ml-auto whitespace-nowrap",
          {
            "text-primary2 dark:text-white !cursor-pointer":
              status == STATUS.ACTIVE,
          }
        )}
        onClick={
          status == STATUS.ACTIVE ? logoutDevice?.bind(null, uuid) : undefined
        }
      >
        {status == STATUS.ACTIVE
          ? t("manage-account.current")
          : t("log-out.log-out")}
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
            {`${city ? `${city}, ` : ""}${country ? country : ""}`}
          </div>
          <div className="text-sm leading-5 text-secondary/60 dark:text-neutral-gray8/60">
            {ipAddress}
          </div>
        </div>
        <div className="text-sm leading-5 text-primary2 w-full dark:text-white">
          {formatDateByTimestamp(Number(date) / 1000, "MMM D, YYYY h:mm A")}
        </div>
        {renderDevice()}
      </div>
    </div>
  );
};
