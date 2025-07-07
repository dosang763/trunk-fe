"use client";

import { useState } from "react";
import AccountInfo from "./AccountInfo";
import DeleteAccount from "./DeleteAccount";
import Gender from "./Gender";
import ManageDevices from "./ManageDevices";
import MatureContent from "./MatureContent";

const ManageAccount = () => {
  const [isDeleteAccount, setIsDeleteAccount] = useState(false);
  return (
    <div className="container max-w-8xl mx-auto px-5 pt-5 pb-[100px] sm:pt-[30px] flex flex-col gap-5">
      {!isDeleteAccount ? (
        <>
          <AccountInfo />
          <MatureContent />
          <Gender />
          <ManageDevices />
          <DeleteAccount onHandleDelete={() => setIsDeleteAccount(true)} />
        </>
      ) : (
        <>Delete account</>
      )}
    </div>
  );
};

export default ManageAccount;
