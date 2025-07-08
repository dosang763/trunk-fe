"use client";

import AppButton from "@/components/base/AppButton";
import useAccessibility from "@/hooks/useAccessibility";
import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";
import PickYourPlan from "@/public/images/pick-your-plan.png";
import Image from "next/image";
import Link from "next/link";

const Subscription = () => {
  const { setIsExpandQuickPanel } = useAccessibility();
  return (
    <Link href="/subscription" passHref onClick={() => setIsExpandQuickPanel()}>
      <div className="flex flex-row items-center justify-between bg-neutral-gray4 p-4 rounded-lg">
        <div>
          <div className="text-base leading-[22px] font-bold">
            No subscription in use.
          </div>
          <div className="font-medium text-tiny leading-[130%] text-secondary/60">
            Activate subscription
          </div>
        </div>
        <ChevronRight24Icon />
      </div>
      <div className="flex flex-row items-center justify-between mt-2.5 bg-primary p-4 rounded-lg text-white">
        <div className="flex flex-col gap-1">
          <Image
            src={PickYourPlan.src}
            alt=""
            width={PickYourPlan.width}
            height={PickYourPlan.height}
          />
          <div className="font-medium text-tiny leading-[110%]">
            Subscribe now to binge to your heart’s content.
          </div>
        </div>
        <AppButton className="uppercase bg-btn-subscribe py-[5px]! px-2.5! rounded-sm border border-white text-[10px] leading-[100%] font-bold">
          SUBSCRIBE
        </AppButton>
      </div>
    </Link>
  );
};

export default Subscription;
