"use client";
import AppButton from "@/components/base/AppButton";
import Subscription from "@/components/pages/subscription/Subscription";
import { useRouter } from "@/i18n/routing";
import UserLayout from "@/layouts";
import CloseIcon from "@/public/icons/close.svg";
import classNames from "classnames";

const Page = () => {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };
  return (
    <UserLayout>
      <div
        className={classNames(
          "ml-auto",
          "w-[30px] h-[30px] rounded-[8px]",
          "flex items-center justify-center cursor-pointer",
          "absolute top-[20px] right-[20px]  z-10",
          "bg-tertiary/12 dark:bg-Dark-Fills-Tertiary"
        )}
        onClick={handleClose}
      >
        <CloseIcon className="text-secondary dark:text-neutral-gray8" />
      </div>
      <Subscription />
    </UserLayout>
  );
};

export default Page;
