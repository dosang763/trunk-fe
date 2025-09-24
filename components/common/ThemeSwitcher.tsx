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
const INACTIVE_COUNT_KEY = "inactiveCount";

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const { openModal, shift } = useModal();
  const [isAdultVerified, setIsAdultVerified] = useState(false);
  const [activeCount, setActiveCount] = useState(0);
  const [inactiveCount, setInactiveCount] = useState(0);
  const { isAuth } = useAuth();
  const { profile } = useManageAccount();
  const { onHandleSubmit } = useManageAccount();

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      if (!isAuth) {
        const currentMode = localStorage.getItem(SAFE_MODE_KEY);

        if (currentMode === "active") {
          // Chuyển từ active sang inactive
          if (inactiveCount >= 1) {
            // Đã verify trước đó, chuyển trực tiếp
            setIsAdultVerified(true);
            localStorage.setItem(SAFE_MODE_KEY, "inactive");
            window.location.reload();
            return;
          }

          // Lần đầu tiên, cần verify
          openModal({
            type: "popup/adult-verification",
            propsState: {
              onConfirmHandler: async () => {
                setIsAdultVerified(true);
                localStorage.setItem(SAFE_MODE_KEY, "inactive");

                // Tăng inactiveCount
                const newInactiveCount = inactiveCount + 1;
                setInactiveCount(newInactiveCount);
                localStorage.setItem(
                  INACTIVE_COUNT_KEY,
                  newInactiveCount.toString()
                );

                shift();
                window.location.reload();
              },
            },
          });
        } else {
          // Chuyển từ inactive sang active
          if (inactiveCount >= 1) {
            setIsAdultVerified(false);
            localStorage.setItem(SAFE_MODE_KEY, "active");
            window.location.reload();
          }
        }
        return;
      }

      // Logic login
      if (!checked) {
        // Turn off adult mode
        setIsAdultVerified(false);
        localStorage.setItem(SAFE_MODE_KEY, "active");

        // inactiveCount
        const newInactiveCount = inactiveCount + 1;
        setInactiveCount(newInactiveCount);
        localStorage.setItem(INACTIVE_COUNT_KEY, newInactiveCount.toString());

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
        // Turn on adult mode
        if (inactiveCount >= 1) {
          setIsAdultVerified(true);
          localStorage.setItem(SAFE_MODE_KEY, "inactive");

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

        // First time verification - show modal
        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: async () => {
              // Set adult verified in localStorage
              setIsAdultVerified(true);
              localStorage.setItem(SAFE_MODE_KEY, "inactive");

              // Increment inactiveCount and save to localStorage
              const newInactiveCount = inactiveCount + 1;
              setInactiveCount(newInactiveCount);
              localStorage.setItem(
                INACTIVE_COUNT_KEY,
                newInactiveCount.toString()
              );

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
    [openModal, shift, isAuth, onHandleSubmit, inactiveCount]
  );

  // Initialize from localStorage on mount
  useEffect(() => {
    const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
    const savedActiveCount = localStorage.getItem(ACTIVE_COUNT_KEY);
    const savedInactiveCount = localStorage.getItem(INACTIVE_COUNT_KEY);

    if (savedSafeMode === null) {
      localStorage.setItem(SAFE_MODE_KEY, "active");
      setIsAdultVerified(false);
    } else {
      setIsAdultVerified(savedSafeMode === "inactive");
    }

    if (savedActiveCount) {
      setActiveCount(parseInt(savedActiveCount, 10));
    }
    if (savedInactiveCount) {
      setInactiveCount(parseInt(savedInactiveCount, 10));
    }
  }, []);

  // Update localStorage when isAdultVerified changes
  useEffect(() => {
    if (isAdultVerified === false) {
      localStorage.setItem(SAFE_MODE_KEY, "active");
    } else {
      localStorage.setItem(SAFE_MODE_KEY, "inactive");
    }
  }, [isAdultVerified]);

  // Sync with profile when logged in
  useEffect(() => {
    if (isAuth && profile?.isAdultVerified !== undefined) {
      const profileStatus = profile?.isAdultVerified;
      setIsAdultVerified(profileStatus);

      localStorage.setItem(
        SAFE_MODE_KEY,
        profileStatus === false ? "active" : "inactive"
      );
    }
  }, [isAuth, profile?.isAdultVerified]);

  return (
    <button
      className={classNames(
        "flex justify-center items-center px-[9px] py-[8px] rounded-lg border transition-all duration-200 text-[12px] leading-[18px] bg-primary2 cursor-pointer min-w-[110px] text-center h-[36px]",
        isAdultVerified === false
          ? " border-text-safe text-text-safe "
          : " border-family-safe text-white ",
        className
      )}
      onClick={() => onHandleChange(!isAdultVerified)}
    >
      {isAdultVerified === false && <IconCheckAdult />}
      <span className="font-medium">Family Safe</span>
    </button>
  );
};
