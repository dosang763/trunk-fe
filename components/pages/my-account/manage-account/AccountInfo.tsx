"use client";

import AppInput from "@/components/base/AppInput";
import SectionGrid from "../components/SectionGrid";
import { useAppSelector } from "@/stores/hook";
import ChangePassword from "./ChangePassword";

const AccountInfo = () => {
  const { user } = useAppSelector((state) => state.auth);

  const isSNS = false;
  return (
    <>
      <SectionGrid title="Connected Account">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 flex-1">
          <div className="text-base font-medium w-[200px]">
            {isSNS ? "Google" : "Email"}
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
