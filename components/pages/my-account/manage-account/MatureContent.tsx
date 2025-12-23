"use client";

import AppToggle from "@/components/base/AppToggle";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import {
  authActions,
  SAFE_MODE_KEY,
  SAFE_MODE_VALUE,
} from "@/stores/auth/authSlice";
import { useAppSelector, useAppDispatch } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import SectionGrid from "../components/SectionGrid";
import useManageAccount from "../hooks/useManageAccount";

const INACTIVE_COUNT_KEY = "inactiveCount";

const MatureContent = () => {
  const dispatch = useAppDispatch();
  const { onHandleSubmit } = useManageAccount();
  const { profile } = useAuth();
  const t = useTranslations("common");
  const { isAuth } = useAuth();
  const { openModal, shift } = useModal();
  const { disableSafeMode } = useAppSelector((state) => state.country);

  const [isMatureContent, setIsMatureContent] = useState(
    profile?.isMatureContent
  );

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      // Prevent toggling if disableSafeMode is true and safeModeAvailable is false
      if (disableSafeMode && profile?.safeModeAvailable === false) {
        return;
      }


      const currentInactiveCount = parseInt(
        localStorage.getItem(INACTIVE_COUNT_KEY) || "0",
        10
      );

      if (!checked) {
        setIsMatureContent(false);
        // Sync with ThemeSwitcher: Update storage and redux
        localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
        sessionStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
        dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));

        // Update inactiveCount
        const newInactiveCount = currentInactiveCount + 1;
        localStorage.setItem(INACTIVE_COUNT_KEY, newInactiveCount.toString());

        try {
          await onHandleSubmit({
            isAdultVerified: false,
            isMatureContent: false,
          });
        } catch (error) {
          console.error("Failed to update adult verification status:", error);
        }
      } else {
        const enableMatureContent = async () => {
          setIsMatureContent(true);
          localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
          sessionStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
          dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));

          try {
            await onHandleSubmit({
              isAdultVerified: true,
              isMatureContent: true,
            });
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
          }
        };

        if (
          currentInactiveCount >= 1
        ) {
          await enableMatureContent();
          return;
        }

        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: async () => {
              await enableMatureContent();
              shift();
            },
          },
        });
      }
    },
    [
      openModal,
      shift,
      onHandleSubmit,
      profile?.countAdultVerified,
      disableSafeMode,
      profile?.safeModeAvailable,
      dispatch,
    ]
  );
    useEffect(() => {
      if (typeof window === "undefined") return;
  
      const hasSession = sessionStorage.getItem("__HAS_SESSION__");
  
      if (!hasSession) {
        localStorage.removeItem(INACTIVE_COUNT_KEY);
        localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
      }
  
      sessionStorage.setItem("__HAS_SESSION__", "1");
    }, []);

 
  

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
      // If the browser has just been restarted, prioritize the storage state (which was reset to active in beforeunload).
      if (savedSafeMode === SAFE_MODE_VALUE.ACTIVE) {
        setIsMatureContent(false);
        return;
      }
    }
    setIsMatureContent(profile?.isMatureContent);
  }, [profile?.isMatureContent]);

  return (
    <SectionGrid title={t("manage-account.mature-content")}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 flex-1">
        <div className="flex flex-col gap-2.5">
          <div className="text-base leading-full text-primary2 font-medium dark:text-white">
            {t("manage-account.show-mature-content")}
          </div>
          <div className="text-tiny leading-[130%] text-secondary/60 font-medium whitespace-pre-line dark:text-neutral-gray8/60">
            {t("manage-account.show-mature-content-note")}
          </div>
        </div>
        <AppToggle
          className="ml-auto"
          checked={
            disableSafeMode && profile?.safeModeAvailable === false
              ? false
              : isMatureContent
          }
          onHandleChange={onHandleChange}
          disabled={disableSafeMode && profile?.safeModeAvailable === false}
        />
      </div>
      {disableSafeMode && profile?.safeModeAvailable === false && (
        <div className="py-[10px] bg-red1 dark:bg-red2  rounded-[10px] text-center mt-[10px]">
          <div className="text-[14px] text-primary2 dark:text-white font-medium">
            {t("manage-account.mature-content-restricted")}
          </div>
        </div>
      )}
    </SectionGrid>
  );
};

export default MatureContent;
