"use client";

import AppButton from "@/components/base/AppButton";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import IconCheckAdult from "@/public/icons/icon-check-adult.svg";
import classNames from "classnames";
import React, { useCallback, useEffect, useState } from "react";

// Constants for localStorage keys
const SAFE_MODE_KEY = "x-safe-mode";
const ACTIVE_COUNT_KEY = "activeCount";

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const { openModal, shift } = useModal();
  const [isAdultVerified, setIsAdultVerified] = useState(false);
  const [activeCount, setActiveCount] = useState(0);
  const { isAuth } = useAuth();
  const { profile } = useManageAccount();
  const { onHandleSubmit } = useManageAccount();

  // Initialize from localStorage on mount
  useEffect(() => {
    const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
    const savedActiveCount = localStorage.getItem(ACTIVE_COUNT_KEY);

    if (savedSafeMode) {
      // If there's a saved value, use it
      setIsAdultVerified(savedSafeMode === "active");
    } else {
      // First time visit - auto set to inactive
      localStorage.setItem(SAFE_MODE_KEY, "inactive");
      setIsAdultVerified(false);
    }

    if (savedActiveCount) {
      setActiveCount(parseInt(savedActiveCount, 10));
    }
  }, []);

  // Update localStorage when isAdultVerified changes
  useEffect(() => {
    localStorage.setItem(
      SAFE_MODE_KEY,
      isAdultVerified ? "active" : "inactive"
    );
  }, [isAdultVerified]);

  // Sync with profile when logged in
  useEffect(() => {
    if (isAuth && profile?.isAdultVerified !== undefined) {
      const profileStatus = profile.isAdultVerified;
      setIsAdultVerified(profileStatus);
      localStorage.setItem(
        SAFE_MODE_KEY,
        profileStatus ? "active" : "inactive"
      );
    }
  }, [isAuth, profile?.isAdultVerified]);

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      if (!checked) {
        // Turn off adult mode
        setIsAdultVerified(false);
        localStorage.setItem(SAFE_MODE_KEY, "inactive");

        // Only call API if logged in
        if (isAuth) {
          try {
            await onHandleSubmit({
              isAdultVerified: false,
              isMatureContent: false,
            });
            window.location.reload();
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
          }
        }
      } else {
        // Turn on adult mode
        if (activeCount >= 1) {
          // User has verified before - directly set active
          setIsAdultVerified(true);
          localStorage.setItem(SAFE_MODE_KEY, "active");

          // Only call API if logged in
          if (isAuth) {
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
          }
          return;
        }

        // First time verification - show modal
        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: async () => {
              // Set adult verified in localStorage
              setIsAdultVerified(true);
              localStorage.setItem(SAFE_MODE_KEY, "active");

              // Increment activeCount and save to localStorage
              const newActiveCount = activeCount + 1;
              setActiveCount(newActiveCount);
              localStorage.setItem(ACTIVE_COUNT_KEY, newActiveCount.toString());

              // Only call API if logged in
              if (isAuth) {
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
              }
              shift();
            },
          },
        });
      }
    },
    [openModal, shift, isAuth, onHandleSubmit, activeCount]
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
