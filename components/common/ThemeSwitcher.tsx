"use client";

import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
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
          await onHandleSubmit({ isAdultVerified: false });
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
        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: () => {
              setIsAdultVerified(true);
              shift();
            },
          },
        });
      }
    },
    [openModal, shift, isAuth, onHandleSubmit]
  );

  return (
    <label
      className={classNames(
        "inline-flex items-center cursor-pointer",
        className
      )}
    >
      <input
        type="checkbox"
        className="sr-only peer"
        checked={isAdultVerified}
        onChange={(e) => onHandleChange(e.target.checked)}
      />
      <div
        className="flex items-center relative w-10 h-3 
      bg-charcoal-gray rounded-full peer peer-checked:after:translate-x-full 
      rtl:peer-checked:after:-translate-x-full
      after:content-['R'] after:font-bold after:text-[10px] after:text-white after:text-center
      after:leading-[100%] after:flex after:items-center after:justify-center
      after:absolute after:top-1/2 after:-translate-y-1/2 
      after:bg-charcoal-gray after:border-charcoal-gray after:border 
      after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary peer-checked:after:bg-primary peer-checked:after:border-primary
      after:shadow-1"
      ></div>
    </label>
  );
};
