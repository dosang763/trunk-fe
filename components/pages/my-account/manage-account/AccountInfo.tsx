"use client";

import AppInput from "@/components/base/AppInput";
import SectionGrid from "../components/SectionGrid";
import { useAppSelector } from "@/stores/hook";
import ChangePassword from "./ChangePassword";
import GoogleIcon from "@/public/icons/google.svg";
import EmailIcon from "@/public/icons/icon-email.svg";
import { useTranslations } from "next-intl";

const AccountInfo = () => {
  const t = useTranslations("common");
  const { profile } = useAppSelector((state) => state.auth);

  const isSNS = false;
  return (
    <>
      <SectionGrid title={t("manage-account.connected-account")}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 flex-1">
          <div className="text-base font-medium w-[200px] dark:text-white">
            {isSNS ? (
              <div className="flex items-center gap-2">
                <GoogleIcon className=" dark:text-white" />
                {t("manage-account.google")}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <EmailIcon className=" dark:text-white" />
                {t("manage-account.email")}
              </div>
            )}
          </div>

          <AppInput
            disabled
            value={profile?.email}
            classNameRoot="max-w-[400px] w-full"
          />
        </div>
      </SectionGrid>

      {!isSNS && <ChangePassword />}
    </>
  );
};

export default AccountInfo;
