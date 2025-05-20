import classNames from "classnames";
import { useCallback, useEffect, useState } from "react";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import { Button } from "../bases/Button";

type Props = {
  children: React.ReactNode;
};

const MissionTooltip = ({ children }: Props) => {
  const [isMobile] = useWindowResizeMobile(1024);
  const [generatedId, setGeneratedId] = useState("");
  const [bShowMissionTooltip, setShowMissionTooltip] = useState<boolean>(false);
  const [contentPosition, setContentPosition] = useState({
    left: "",
    right: "",
  });
  const [suffixPosition, setSuffixPosition] = useState({
    left: "",
    right: "",
  });

  const loadPosition = useCallback(() => {
    const container = document
      .getElementById(`missionTooltip-container-${generatedId}`)
      ?.getBoundingClientRect();
    const content = document
      .getElementById(`missionTooltip-content-${generatedId}`)
      ?.getBoundingClientRect();
    const children = document
      .getElementById(`missionTooltip-position-${generatedId}`)
      ?.getBoundingClientRect();
    if (!container || !children || !content) return;
    const contentPosition = {
      left: "",
      right: "",
    };
    const suffixPosition = {
      left: "",
      right: "",
    };
    contentPosition.right = "0";
    suffixPosition.right = `${container.width / 0.75}px`;
    setContentPosition(contentPosition);
    setSuffixPosition(suffixPosition);
  }, [generatedId]);

  useEffect(() => {
    const random = `${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 10000)}`;
    setGeneratedId(random);
  }, []);

  useEffect(() => {
    document
      .getElementById(`missionTooltip-container-${generatedId}`)
      ?.addEventListener("mouseenter", loadPosition);

    return () => {
      document
        .getElementById(`missionTooltip-container-${generatedId}`)
        ?.removeEventListener("mouseenter", loadPosition);
    };
  }, [generatedId, loadPosition]);

  useEffect(() => {
    loadPosition();
  }, [loadPosition]);

  return (
    <>
      <div
        className={classNames("relative inline-block group")}
        id={`missionTooltip-container-${generatedId}`}
      >
        <div className="cursor-pointer" onClick={() => setShowMissionTooltip(true)}>
          {children}
        </div>
        <div
          className={classNames(
            "absolute bottom-0 invisible w-[335px] h-[126px] mt-3 -mr-4 top-[100%]",
            { "!visible": bShowMissionTooltip, "!w-[90vw]": isMobile },
          )}
          id={`missionTooltip-content-${generatedId}`}
          style={{ ...contentPosition }}
        >
          <div
            className={classNames(
              "relative flex flex-col z-15 p-[20px] text-[15px] font-normal text-black dark:text-white/90",
              "bg-modal-light dark:bg-modal-dark shadow-lg rounded-[20px]",
              { "!ml-5 !-mr-8": isMobile },
            )}
          >
            <div className="!font-bold">Mission</div>
            <div className="text-[15px] font-normal leading-5">
              You can accumulate EP or FLKZ tokens based on the performance of each mission.
            </div>
            <div className="w-full flex items-center justify-end text-[#EE312F] font-bold">
              <Button className="text-[15px] -mr-4" onClick={() => setShowMissionTooltip(false)}>
                GOT IT
              </Button>
            </div>
          </div>
          <div
            className={classNames(
              "w-3 h-3 -mt-[6px] rotate-45 z-15 bg-modal-light dark:bg-modal-dark absolute top-0",
            )}
            id={`missionTooltip-position-${generatedId}`}
            style={{ ...suffixPosition }}
          />
        </div>
      </div>
      <div
        onClick={() => setShowMissionTooltip(false)}
        className={classNames(
          "absolute top-0 left-0 bottom-0 right-0 bg-modal-backdrop/70 invisible z-10",
          { "!visible": bShowMissionTooltip },
        )}
      />
    </>
  );
};

export default MissionTooltip;
