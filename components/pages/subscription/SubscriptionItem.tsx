import Check20Icon from "@/public/icons/check20.svg";
import BGAroundIcon from "@/public/icons/bg-around.svg";

import AppButton from "@/components/base/AppButton";
import classNames from "classnames";

interface ISubscriptionItemProps {
  isPopular?: boolean;
  isCurrent?: boolean;
}

const SubscriptionItem = ({ isPopular, isCurrent }: ISubscriptionItemProps) => {
  return (
    <div
      className={classNames(
        "bg-tertiary/8 hover:bg-primary2/10 border border-white/10 overflow-hidden rounded-[20px]",
        isPopular && "border-primary!"
      )}
    >
      <div className="flex flex-row items-start justify-between px-[30px] py-[26px] border-b border-neutral-gray3/25">
        <h2 className="font-bold">1 Month</h2>
        {isPopular && (
          <div className="px-2.5 py-[5px] text-[13px] font-bold leading-full bg-bagde-popular border border-primary2 rounded-sm text-black">
            Popular
          </div>
        )}
      </div>
      <div className="px-[30px] py-[30px]">
        <div className="flex flex-row items-start justify-between">
          <div>
            <div
              className={classNames("font-semibold text-[32px] leading-full", {
                "text-primary": isPopular,
              })}
            >
              $9.99
            </div>
            <div className="font-medium text-lg leading-full text-white/40 mt-[5px]">
              $11.99
            </div>
            <div className="font-medium text-tiny leading-[130%] text-white/40 mt-2.5">
              Billed every month
            </div>
          </div>
          <div className="relative">
            <BGAroundIcon
              className={classNames("text-white", {
                "text-primary!": isPopular,
              })}
            />
            <span className="flex flex-col items-center justify-center gap-1 absolute top-0 left-0 w-full h-full">
              <span
                className={classNames(
                  "text-lg leading-full font-extrabold text-primary",
                  {
                    "text-white!": isPopular,
                  }
                )}
              >
                50%
              </span>
              <span
                className={classNames(
                  "text-tiny leading-full font-extrabold text-primary",
                  {
                    "text-white!": isPopular,
                  }
                )}
              >
                OFF
              </span>
            </span>
          </div>
        </div>
        <AppButton
          className={classNames("w-full mt-[50px]", {
            "text-neutral-gray8/30!": isCurrent,
          })}
          variant={isPopular || isCurrent ? "contained" : "plain"}
          color={isPopular && !isCurrent ? "primary" : "tertiary"}
          disabled={isCurrent}
        >
          Select Plan
        </AppButton>
        <div className="mt-[30px]">
          <ul className="list-disc list-inside text-sm leading-5">
            <li className="flex items-start gap-2 font-normal text-white/70">
              <Check20Icon className="text-white/40" />
              Dive into unlimited VIP-exclusive comics
            </li>
            <li className="flex items-start gap-2 font-normal text-white/70">
              <Check20Icon className="text-white/40" />
              Snag 10 bonus coins every single month
            </li>
            <li className="flex items-start gap-2 font-normal text-white/70">
              <Check20Icon className="text-white/40" />
              Cancel anytime, no strings attached
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionItem;
