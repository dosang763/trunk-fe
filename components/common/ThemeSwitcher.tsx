"use client";

import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import classNames from "classnames";
import React, { useCallback, useEffect } from "react";

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const { openModal, shift } = useModal();
  const [checked, setChecked] = React.useState(false);
  const { isAuth } = useAuth();
  const { profile } = useManageAccount();
  const { onHandleSubmit } = useManageAccount();

  useEffect(() => {
    if ((profile as any)?.isAdultVerified !== undefined) {
      setChecked((profile as any).isAdultVerified);
    }
  }, [(profile as any)?.isAdultVerified]);

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      if (!checked) {
        setChecked(false);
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
              setChecked(true);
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
        checked={(profile as any)?.isAdultVerified || false}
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
