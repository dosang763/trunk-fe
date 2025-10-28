"use client";

import AppToggle from "@/components/base/AppToggle";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useAppSelector } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import SectionGrid from "../components/SectionGrid";
import useManageAccount from "../hooks/useManageAccount";

const MatureContent = () => {
  const { onHandleSubmit } = useManageAccount();
  const { profile } = useAuth();
  const t = useTranslations("common");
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

      if (!checked) {
        setIsMatureContent(false);
        try {
          await onHandleSubmit({
            isAdultVerified: false,
            isMatureContent: false,
          });
        } catch (error) {
          console.error("Failed to update adult verification status:", error);
        }
      } else {
        if (profile?.countAdultVerified && profile.countAdultVerified >= 1) {
          setIsMatureContent(true);
          try {
            await onHandleSubmit({
              isAdultVerified: true,
              isMatureContent: true,
            });
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
          }
          return;
        }

        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: async () => {
              setIsMatureContent(true);
              try {
                await onHandleSubmit({
                  isAdultVerified: true,
                  isMatureContent: true,
                });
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
    [
      openModal,
      shift,
      onHandleSubmit,
      profile?.countAdultVerified,
      disableSafeMode,
      profile?.safeModeAvailable,
    ]
  );

  useEffect(() => {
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
              : profile?.isMatureContent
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
