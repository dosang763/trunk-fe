import classNames from "classnames";
import { useCallback, useEffect, useState } from "react";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import { Button } from "../bases/Button";

type Props = {
  children: React.ReactNode;
};

const ReferralLinkTooltip = ({ children }: Props) => {
  const [isMobile] = useWindowResizeMobile(1024);
  const [generatedId, setGeneratedId] = useState("");
  const [bShowReferralTooltip, setShowReferralTooltip] = useState<boolean>(false);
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
      .getElementById(`referralLinkTooltip-container-${generatedId}`)
      ?.getBoundingClientRect();
    const content = document
      .getElementById(`referralLinkTooltip-content-${generatedId}`)
      ?.getBoundingClientRect();
    const children = document
      .getElementById(`referralLinkTooltip-position-${generatedId}`)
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
      .getElementById(`referralLinkTooltip-container-${generatedId}`)
      ?.addEventListener("mouseenter", loadPosition);

    return () => {
      document
        .getElementById(`referralLinkTooltip-container-${generatedId}`)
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
        id={`referralLinkTooltip-container-${generatedId}`}
      >
        <div className="cursor-pointer" onClick={() => setShowReferralTooltip(true)}>
          {children}
        </div>
        <div
          className={classNames(
            "absolute bottom-0 invisible w-[390px] h-[430px] mt-3 -mr-4 top-[100%]",
            { "!visible": bShowReferralTooltip, "!w-[85vw] ml-3": isMobile },
          )}
          id={`referralLinkTooltip-content-${generatedId}`}
          style={{ ...contentPosition }}
        >
          <div
            className={classNames(
              "relative flex flex-col z-15 p-[20px] text-[15px] font-normal text-black dark:text-white/90 bg-modal-light dark:bg-modal-dark shadow-lg rounded-[20px]",
            )}
          >
            <div className="!font-semibold">Referral Link</div>
            <div>
              A system where users can earn rewards based on missions when other users access the
              particular link.
            </div>
            <ul className="px-6">
              <li className="list-disc">
                You can add a referral link by clicking on the + Referral button.
              </li>
              <li className="list-disc">
                When adding a link, you can customize your link by adding in different characters
                after the underscore(_) highlighted in blue, and once you make the edits and click
                &quot;Register&quot;, the code is saved. You can then copy the saved code for
                promotional activities.
              </li>
              <li className="list-disc">
                Please note that once a referral link is saved, it cannot be modified.
              </li>
            </ul>
            <div className="text-red-500 mt-3">※ Caution!</div>
            <div>If abuse is detected, your earnings may be confiscated, so please be aware.</div>
            <div className="w-full flex items-center justify-end text-red-600 mt-3">
              <Button className="text-[15px]" onClick={() => setShowReferralTooltip(false)}>
                GOT IT
              </Button>
            </div>
          </div>
          <div
            className={classNames(
              "w-3 h-3 -mt-[6px] rotate-45 z-15 bg-modal-light dark:bg-modal-dark absolute top-0",
            )}
            id={`referralLinkTooltip-position-${generatedId}`}
            style={{ ...suffixPosition }}
          />
        </div>
      </div>
      <div
        onClick={() => setShowReferralTooltip(false)}
        className={classNames(
          "absolute top-0 left-0 bottom-0 right-0 bg-modal-backdrop/70 invisible z-10",
          { "!visible": bShowReferralTooltip },
        )}
      />
    </>
  );
};

export default ReferralLinkTooltip;
