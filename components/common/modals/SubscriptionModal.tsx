"use client";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useModal from "@/hooks/useModal";
import Link from "next/link";

export interface ISubscriptionModalProps {
  container: HTMLElement;
}

interface ISubscriptionOption {
  id: number;
  title: string;
  price: string;
  period: string;
  saleOffer?: string;
  hint?: string;
  isPopular?: boolean;
}

const SubscriptionModal = ({ container }: ISubscriptionModalProps) => {
  const { shift } = useModal();
  const listSubscription: ISubscriptionOption[] = [
    {
      id: 1,
      title: "1 Month",
      price: "9.99",
      period: "Monthly",
      saleOffer: "",
      hint: "",
    },
    {
      id: 2,
      title: "3 Months",
      price: "7.99",
      period: "Monthly",
      saleOffer: "33% OFF",
      hint: "2+1 months",
      isPopular: true,
    },
    {
      id: 3,
      title: "6 Months",
      price: "5.99",
      period: "Monthly",
      saleOffer: "50% OFF",
      hint: "3+3 months",
    },
  ];
  return (
    <AppModal container={container} className="w-[500px] pt-12 pb-14 lg:px-10">
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            Subscription
          </h2>
          <div className="mt-[30px] flex flex-col gap-4">
            {listSubscription.map((s) => (
              <div key={s.id} className="relative">
                {s.isPopular && (
                  <div className="absolute -top-1 -left-[2px] bg-bagde-popular border border-primary2 rounded-sm">
                    Popular
                  </div>
                )}
                <div className="flex flex-row justify-between h-[90px] w-full border border-secondary/30 rounded-lg group overflow-hidden transition-all cursor-pointer hover:border-transparent hover:ring-2 hover:ring-primary">
                  <div className="flex flex-col items-center justify-center gap-1 w-[235px] shrink-0">
                    <div className="text-btn-lg font-bold text-primary2">
                      {s.title}
                    </div>
                    {s.hint && (
                      <div className="bg-tertiary/8 rounded-full w-[120px] py-1 text-tiny leading-[130%] text-secondary/60 font-medium">
                        {s.hint}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-center justify-center max-w-[165px] w-full h-full bg-tertiary/8 group-hover:bg-primary1">
                    {s.saleOffer && (
                      <div className="bg-primary text-white rounded-base text-btn-base font-bold py-0.5 px-2.5 w-fit">
                        {s.saleOffer}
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
      </div>
    </AppModal>
  );
};

export default SubscriptionModal;
