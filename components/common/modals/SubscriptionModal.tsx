"use client";

import AppModal from "@/components/base/AppModal";
import Subscription from "@/components/pages/subscription/Subscription";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import useSubscription from "@/hooks/useSubscription";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { ISubscriptionPlan } from "@/services/subscription/SubscriptionService.type";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export interface ISubscriptionModalProps {
  container: HTMLElement;
}

const SubscriptionModal = ({ container }: ISubscriptionModalProps) => {
  const { shift } = useModal();
  const { getProfile } = useAuth();

  const pathname = usePathname(); // Lấy pathname hiện tại
  const searchParams = useSearchParams(); // Lấy search params
  const {
    subscriptionPlansData,
    isLoadingFetch,
    getAllSubscription,
    resetSubsccriptionPlan,
    registerSubscription,
  } = useSubscription();

  useEffect(() => {
    getAllSubscription();
    return () => {
      resetSubsccriptionPlan();
    };
  }, [getAllSubscription, resetSubsccriptionPlan]);

  const onHandleClick = async (data: ISubscriptionPlan) => {
    registerSubscription({
      planId: data.id,
      paymentMethod: "paypal",
      currency: data.currency,
    }).then(() => {
      shift();
      getProfile();
    });
  };

  return (
    <AppModal
      container={container}
      className="!w-[100vw] !min-w-[100vw] !h-[100vh] !max-h-[100vh] !m-0 !rounded-none !p-0"
    >
      <div className="w-full h-full dark:bg-primary2 bg-white">
        <div onClick={() => shift()}>
          <Header bAlwaysOnTop />
        </div>
        <Subscription />
        <div onClick={() => shift()}>
          <Footer />
        </div>
      </div>
      {/* <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            Subscription
          </h2>
          <Skeleton
            loading={isLoadingFetch}
            items={
              <div className="mt-[30px] flex flex-col gap-4">
                {Array.from({ length: 3 }).map((s, index) => (
                  <div key={index} className="relative">
                    <div className="flex flex-row justify-between h-[90px] w-full border border-secondary/30 rounded-lg group overflow-hidden transition-all cursor-pointer">
                      <div className="flex flex-col items-center justify-center gap-1 w-[235px] shrink-0">
                        <div className="h-[24px] w-[120px] rounded-[20px] bg-skeleton"></div>
                        <div className="h-[24px] w-[120px] rounded-[20px] bg-skeleton"></div>
                      </div>
                      <div className="flex flex-col items-center justify-center max-w-[165px] w-full h-full bg-tertiary/8">
                        <div className="h-[18px] w-[80px] rounded-[20px] bg-gray-200"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            }
          >
            <div className="mt-[30px] flex flex-col gap-4">
              {subscriptionPlansData.map((s) => (
                <div
                  key={s.id}
                  className="relative"
                  onClick={onHandleClick.bind(null, s)}
                >
                  {s.isPopular && (
                    <div className="absolute -top-1 -left-[2px] bg-bagde-popular border border-primary2 rounded-sm">
                      Popular
                    </div>
                  )}
                  <div className="flex flex-row justify-between h-[90px] w-full border border-secondary/30 rounded-lg group overflow-hidden transition-all cursor-pointer hover:border-transparent hover:ring-2 hover:ring-primary">
                    <div className="flex flex-col items-center justify-center gap-1 w-[235px] shrink-0">
                      <div className="text-btn-lg font-bold text-primary2">
                        {s.name}
                      </div>
                      {s.name && (
                        <div className="bg-tertiary/8 rounded-full w-[120px] py-1 text-tiny leading-[130%] text-secondary/60 font-medium">
                          {s.name}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-center justify-center max-w-[165px] w-full h-full bg-tertiary/8 group-hover:bg-primary1">
                      {s.discountPrice && (
                        <div className="bg-primary text-white rounded-base text-btn-base font-bold py-0.5 px-2.5 w-fit">
                          {s.discountPrice}
                        </div>
                      )}
                      <div className="text-sm font-bold text-primary">
                        $ {s.price}/month
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Skeleton>
          <div className="flex flex-col mt-[30px] text-base leading-[22px] font-[600]">
            <Link href="/subscription" passHref onClick={shift}>
              <AppButton
                variant="plain"
                color="tertiary"
                size="s"
                className="w-fit rounded-[10px] mx-auto underline text-btn-sm font-medium text-primary2"
              >
                Explore Subscription
              </AppButton>
            </Link>
          </div>
        </div>
      </div> */}
    </AppModal>
  );
};

export default SubscriptionModal;
