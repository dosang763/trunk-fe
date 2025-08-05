"use client";

import AppInput from "@/components/base/AppInput";
import SectionGrid from "../components/SectionGrid";
import { useAppSelector } from "@/stores/hook";
import ChangePassword from "./ChangePassword";
import GoogleIcon from "@/public/icons/google.svg";
import EmailIcon from "@/public/icons/icon-email.svg";

const AccountInfo = () => {
  const { user } = useAppSelector((state) => state.auth);

  const isSNS = false;
  return (
    <>
      <SectionGrid title="Connected Account">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 flex-1">
          <div className="text-base font-medium w-[200px] dark:text-white">
            {isSNS ? (
              <div className="flex items-center gap-2">
                <GoogleIcon className=" dark:text-white" />
                Google
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <EmailIcon className=" dark:text-white" />
                Email
              </div>
            )}
          </div>

          <AppInput
            disabled
            value={user?.email}
            classNameRoot="max-w-[400px] w-full"
          />
        </div>
      </SectionGrid>

      {!isSNS && <ChangePassword />}
    </>
  );
};

export default AccountInfo;
