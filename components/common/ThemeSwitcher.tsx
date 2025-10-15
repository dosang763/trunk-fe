"use client";

import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import IconCheckAdult from "@/public/icons/icon-check-adult.svg";
import { countryAsyncActions } from "@/stores/auth/countrySlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";

// Constants for localStorage keys
const SAFE_MODE_KEY = "x-safe-mode";
const ACTIVE_COUNT_KEY = "activeCount";
const INACTIVE_COUNT_KEY = "inactiveCount";

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const { openModal, shift } = useModal();
  const t = useTranslations("common");
  const [isAdultVerified, setIsAdultVerified] = useState(false);
  const [activeCount, setActiveCount] = useState(0);
  const [inactiveCount, setInactiveCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { isAuth } = useAuth();
  const { profile } = useManageAccount();
  const { onHandleSubmit } = useManageAccount();
  const { disableSafeMode } = useAppSelector((state) => state.country);

  const isProcessingRef = useRef(false);
  const isInitializedRef = useRef(false);
  const isManualChangeRef = useRef(false);

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      // Prevent multiple clicks while processing
      if (isProcessingRef.current || isLoading) {
        return;
      }

      isProcessingRef.current = true;
      isManualChangeRef.current = true;
      setIsLoading(true);

      try {
        if (!isAuth) {
          const currentMode = localStorage.getItem(SAFE_MODE_KEY);

          if (currentMode === "active") {
            if (inactiveCount >= 1) {
              setIsAdultVerified(true);
              // Update localStorage immediately to prevent race condition
              localStorage.setItem(SAFE_MODE_KEY, "inactive");
              // Force a small delay to ensure localStorage is updated before any API calls
              await new Promise((resolve) => setTimeout(resolve, 50));
              setTimeout(() => {
                window.location.reload();
              }, 10);
              return;
            }

            // Lần đầu tiên, cần verify
            openModal({
              type: "popup/adult-verification",
              propsState: {
                onConfirmHandler: async () => {
                  setIsAdultVerified(true);
                  // Update localStorage immediately to prevent race condition
                  localStorage.setItem(SAFE_MODE_KEY, "inactive");
                  // Force a small delay to ensure localStorage is updated before any API calls
                  await new Promise((resolve) => setTimeout(resolve, 50));

                  const newInactiveCount = inactiveCount + 1;
                  setInactiveCount(newInactiveCount);
                  localStorage.setItem(
                    INACTIVE_COUNT_KEY,
                    newInactiveCount.toString()
                  );

                  shift();

                  setTimeout(() => {
                    window.location.reload();
                  }, 10);
                },
              },
            });
          } else {
            // Chuyển từ inactive sang active
            if (inactiveCount >= 1) {
              setIsAdultVerified(false);
              // Update localStorage immediately to prevent race condition
              localStorage.setItem(SAFE_MODE_KEY, "active");
              // Force a small delay to ensure localStorage is updated before any API calls
              await new Promise((resolve) => setTimeout(resolve, 50));

              // Check if current path contains '/episode' and redirect to home
              if (pathname && pathname.includes("/episode")) {
                // Delay redirect to ensure state is properly set
                setTimeout(() => {
                  router.push("/");
                }, 10);
              } else {
                // Delay reload to ensure state is properly set
                setTimeout(() => {
                  window.location.reload();
                }, 10);
              }
            }
          }
          return;
        }

        // Logic login
        if (!checked) {
          // Turn off adult mode
          setIsAdultVerified(false);
          // Update localStorage immediately to prevent race condition
          localStorage.setItem(SAFE_MODE_KEY, "active");
          // Force a small delay to ensure localStorage is updated before any API calls
          await new Promise((resolve) => setTimeout(resolve, 50));

          // inactiveCount
          const newInactiveCount = inactiveCount + 1;
          setInactiveCount(newInactiveCount);
          localStorage.setItem(INACTIVE_COUNT_KEY, newInactiveCount.toString());

          try {
            await onHandleSubmit({
              isAdultVerified: false,
              isMatureContent: false,
            });

            if (pathname && pathname.includes("/episode")) {
              setTimeout(() => {
                router.push("/");
              }, 10);
            } else {
              setTimeout(() => {
                window.location.reload();
              }, 10);
            }
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
            // Reset state on error
            setIsAdultVerified(!checked);
            // Reset localStorage on error
            localStorage.setItem(
              SAFE_MODE_KEY,
              !checked ? "inactive" : "active"
            );
          }
        } else {
          // Turn on adult mode
          if (profile?.countAdultVerified && profile?.countAdultVerified >= 1) {
            setIsAdultVerified(true);
            localStorage.setItem(SAFE_MODE_KEY, "inactive");
            await new Promise((resolve) => setTimeout(resolve, 50));

            try {
              await onHandleSubmit({
                isAdultVerified: true,
                isMatureContent: true,
              });
              // Delay reload to ensure state is properly set
              setTimeout(() => {
                window.location.reload();
              }, 10);
            } catch (error) {
              console.error(
                "Failed to update adult verification status:",
                error
              );
              // Reset state on error
              setIsAdultVerified(!checked);
              // Reset localStorage on error
              localStorage.setItem(
                SAFE_MODE_KEY,
                !checked ? "inactive" : "active"
              );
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
                // Update localStorage immediately to prevent race condition
                localStorage.setItem(SAFE_MODE_KEY, "inactive");
                // Force a small delay to ensure localStorage is updated before any API calls
                await new Promise((resolve) => setTimeout(resolve, 50));

                try {
                  await onHandleSubmit({
                    isAdultVerified: true,
                    isMatureContent: true,
                  });
                  // Delay reload to ensure state is properly set
                  setTimeout(() => {
                    window.location.reload();
                  }, 10);
                } catch (error) {
                  console.error(
                    "Failed to update adult verification status:",
                    error
                  );
                  // Reset state on error
                  setIsAdultVerified(false);
                  // Reset localStorage on error
                  localStorage.setItem(SAFE_MODE_KEY, "active");
                }
                shift();
              },
            },
          });
        }
      } finally {
        isProcessingRef.current = false;
        setIsLoading(false);
        setTimeout(() => {
          isManualChangeRef.current = false;
        }, 100);
      }
    },
    [
      openModal,
      shift,
      isAuth,
      onHandleSubmit,
      inactiveCount,
      isLoading,
      disableSafeMode,
    ]
  );

  // Initialize from localStorage on mount - only run once
  useEffect(() => {
    if (isInitializedRef.current) return;

    const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
    const savedActiveCount = localStorage.getItem(ACTIVE_COUNT_KEY);
    const savedInactiveCount = localStorage.getItem(INACTIVE_COUNT_KEY);

    if (savedSafeMode === null) {
      localStorage.setItem(SAFE_MODE_KEY, "active");
      setIsAdultVerified(false);
    } else {
      // If user is from Korea and safe mode is not disabled, force active mode
      if (disableSafeMode === true) {
        setIsAdultVerified(false);
        localStorage.setItem(SAFE_MODE_KEY, "active");
      } else {
        setIsAdultVerified(savedSafeMode === "inactive");
      }
    }

    if (savedActiveCount) {
      setActiveCount(parseInt(savedActiveCount, 10));
    }
    if (savedInactiveCount) {
      setInactiveCount(parseInt(savedInactiveCount, 10));
    }

    isInitializedRef.current = true;
  }, [disableSafeMode]);

  // Update localStorage when isAdultVerified changes (but not during profile sync or manual changes)
  const isProfileSyncing = useRef(false);
  useEffect(() => {
    if (
      isProfileSyncing.current ||
      isManualChangeRef.current ||
      !isInitializedRef.current
    ) {
      if (isProfileSyncing.current) {
        isProfileSyncing.current = false;
      }
      return;
    }

    // Ensure localStorage is always in sync with the current state
    const currentLocalStorage = localStorage.getItem(SAFE_MODE_KEY);
    const expectedValue = isAdultVerified === false ? "active" : "inactive";

    if (currentLocalStorage !== expectedValue) {
      localStorage.setItem(SAFE_MODE_KEY, expectedValue);
    }
  }, [isAdultVerified]);

  // Sync with profile when logged in - but not during manual changes
  useEffect(() => {
    if (
      isAuth &&
      profile?.isAdultVerified !== undefined &&
      !isManualChangeRef.current
    ) {
      isProfileSyncing.current = true;
      let profileStatus = profile?.isAdultVerified;

      if (profile?.safeModeAvailable === false && disableSafeMode === true) {
        profileStatus = false;
      }

      setIsAdultVerified(profileStatus);

      localStorage.setItem(
        SAFE_MODE_KEY,
        profileStatus === false ? "active" : "inactive"
      );
    }
  }, [isAuth, profile?.isAdultVerified, disableSafeMode]);

  useEffect(() => {
    dispatch(countryAsyncActions.detectCountry());
  }, [disableSafeMode]);

  const handleChange = () => {
    // If user is not logged in and disableSafeMode is true, don't allow change
    if (!isAuth && disableSafeMode === true) {
      router.push("/restrict");
      return;
    }

    // If user is logged in and disableSafeMode is false, allow change regardless of safeModeAvailable
    if (isAuth && disableSafeMode === false) {
      onHandleChange(!isAdultVerified);
      return;
    }

    // If user is logged in, prioritize safeModeAvailable over disableSafeMode
    if (isAuth && profile?.safeModeAvailable === false) {
      router.push("/restrict");
      return;
    }

    onHandleChange(!isAdultVerified);
  };

  return (
    <button
      className={classNames(
        "flex justify-center items-center px-[9px] py-[8px] rounded-lg border transition-all duration-200 text-[12px] leading-[18px] bg-primary2 cursor-pointer min-w-[110px] text-center h-[36px]",
        isAdultVerified === false
          ? " border-text-safe text-text-safe "
          : " border-family-safe text-white ",
        (isLoading || isProcessingRef.current) && "cursor-not-allowed",

        className
      )}
      onClick={handleChange}
      disabled={isLoading || isProcessingRef.current}
    >
      {isAdultVerified === false && <IconCheckAdult />}
      <span className="font-medium">{t("theme-switcher.family-safe")}</span>
    </button>
  );
};
