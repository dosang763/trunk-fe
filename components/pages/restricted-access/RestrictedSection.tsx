"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import LogoSmiletoon from "@/public/logos/logo-smiletoon2.svg";
import AppButton from "@/components/base/AppButton";
import RestrictedImage from "@/public/images/bg-res.png";
import { useRouter } from "next/navigation";
import { authActions } from "@/stores/auth/authSlice";
import useAuth from "@/hooks/useAuth";
import { useEffect } from "react";
import { useAppSelector } from "@/stores/hook";

const RestrictedSection = () => {
  const t = useTranslations("common");
  const router = useRouter();
  const { isAuth, profile } = useAuth();
  const { disableSafeMode } = useAppSelector((state) => state.country);
  useEffect(() => {
    if (
      isAuth &&
      profile?.safeModeAvailable === true &&
      disableSafeMode === true
    ) {
      router.back();
    }
  }, [isAuth, router, profile?.safeModeAvailable, disableSafeMode]);

  return (
    <div className="container max-w-6xl1 mx-auto md:px-5 md:pt-5 sm:pt-[50px]">
      <div className="relative w-full h-full border-none md:border-neutral-gray8/16 md:border  rounded-[40px] md:rounded-[40px] md:px-[23px] flex flex-col md:flex-row items-center gap-[50px] md:gap-[80px]">
        <Image
          src={RestrictedImage.src}
          alt=""
          width={RestrictedImage.width}
          height={RestrictedImage.height}
        />
        <div className="flex flex-col items-center justify-center w-full md:w-[444px] h-full px-[20px] md:px-0">
          <LogoSmiletoon />
          <p className="text-[20px] md:text-[24px] font-bold text-white mt-[30px]">
            {t("restricted-access.title")}
          </p>
          <p className="text-[14px] md:text-[16px] font-medium text-neutral-gray8/60 tracking-[-2%] text-center mt-[5px] ">
            {t("restricted-access.description")}
          </p>

          <AppButton
            className="w-full h-[52px] mt-[50px] bg-white !text-primary2 hover:bg-white"
            onClick={() => router.push("/")}
          >
            {t("restricted-access.button")}
          </AppButton>
        </div>
      </div>
    </div>
  );
};

export default RestrictedSection;
