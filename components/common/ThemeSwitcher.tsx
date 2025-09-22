"use client";

import AppButton from "@/components/base/AppButton";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import IconCheckAdult from "@/public/icons/icon-check-adult.svg";
import classNames from "classnames";
import React, { useCallback, useEffect, useState } from "react";

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const { openModal, shift } = useModal();
  const [isAdultVerified, setIsAdultVerified] = useState(false);
  const { isAuth } = useAuth();
  const { profile } = useManageAccount();
  const { onHandleSubmit } = useManageAccount();

  const adultVerificationStatus = profile?.isAdultVerified;

  useEffect(() => {
    if (adultVerificationStatus !== undefined) {
      setIsAdultVerified(adultVerificationStatus);
    }
  }, [adultVerificationStatus]);

  useEffect(() => {
    if (!isAuth) {
      setIsAdultVerified(false);
    }
  }, [isAuth]);

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      if (!checked) {
        setIsAdultVerified(false);
        try {
          await onHandleSubmit({
            isAdultVerified: false,
            isMatureContent: false,
          });
          window.location.reload();
        } catch (error) {
          console.error("Failed to update adult verification status:", error);
        }
      } else {
        if (!isAuth) {
          openModal({
            type: "popup/login",
          });
          return;
        }

        if (profile?.countAdultVerified && profile.countAdultVerified >= 1) {
          setIsAdultVerified(true);
          try {
            await onHandleSubmit({
              isAdultVerified: true,
              isMatureContent: true,
            });
            window.location.reload();
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
          }
          return;
        }

        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: async () => {
              setIsAdultVerified(true);
              try {
                await onHandleSubmit({
                  isAdultVerified: true,
                  isMatureContent: true,
                });
                window.location.reload();
              } catch (error) {
                console.error(
                  "Failed to update adult verification status:",
                  error
                );
              }
              shift();
            },
          },
        });
      }
    },
    [openModal, shift, isAuth, onHandleSubmit, profile?.countAdultVerified]
  );

  return (
    <button
      className={classNames(
        "flex justify-center items-center px-[9px] py-[8px] rounded-lg border transition-all duration-200 text-[12px] leading-[18px] bg-primary2 cursor-pointer min-w-[110px] text-center h-[36px]",
        !isAdultVerified
          ? " border-text-safe text-text-safe "
          : " border-family-safe text-white ",
        className
      )}
      onClick={() => onHandleChange(!isAdultVerified)}
    >
      {!isAdultVerified && <IconCheckAdult />}
      <span className="font-medium">Family Safe</span>
    </button>
  );
};
