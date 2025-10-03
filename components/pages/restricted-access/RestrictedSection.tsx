"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import LogoSmiletoon from "@/public/logos/logo-smiletoon.svg";
import AppButton from "@/components/base/AppButton";
import RestrictedImage from "@/public/images/bg-res.png";
import { useRouter } from "next/navigation";

const RestrictedSection = () => {
  const t = useTranslations("common");
  const router = useRouter();

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 sm:pt-[50px]">
      <div className="relative w-full h-full border border-neutral-gray8/16  rounded-[40px] px-[23px] flex items-center gap-[80px]">
        <Image
          src={RestrictedImage.src}
          alt=""
          width={RestrictedImage.width}
          height={RestrictedImage.height}
        />
        <div className="flex flex-col items-center justify-center w-full md:w-[444px] h-full ">
          <LogoSmiletoon />
          <p className="text-[24px] font-bold text-white mt-[30px]">
            {t("restricted-access.title")}
          </p>
          <p className="text-[16px] font-medium text-neutral-gray8/60 tracking-[-2%] text-center mt-[5px] ">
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
