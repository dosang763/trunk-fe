"use client";

import AppToggle from "@/components/base/AppToggle";
import SectionGrid from "../components/SectionGrid";
import { useAppSelector } from "@/stores/hook";
import useManageAccount from "../hooks/useManageAccount";

const MatureContent = () => {
  const { onHandleSubmit } = useManageAccount();
  const { profile } = useAppSelector((state) => state.auth);

  return (
    <SectionGrid title="Mature Content">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 flex-1">
        <div className="flex flex-col gap-2.5">
          <div className="text-base leading-full text-primary2 font-medium dark:text-white">
            Show mature content (I’m over 18)
          </div>
          <div className="text-tiny leading-[130%] text-secondary/60 font-medium whitespace-pre-line dark:text-neutral-gray8/60">
            Mature stories may contain explicit content and adult themes.{"\n"}
            When this enabled, mature stories may be shown on home and Search.
          </div>
        </div>
        <AppToggle
          className="ml-auto"
          checked={profile?.isMatureContent}
          onHandleChange={(data) =>
            onHandleSubmit({
              isMatureContent: data,
            })
          }
        />
      </div>
    </SectionGrid>
  );
};

export default MatureContent;
