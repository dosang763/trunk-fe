"use client";

import Trash18Icon from "@/public/icons/trash18.svg";

interface DeleteAccountProps {
  onHandleDelete?: () => void;
}
const DeleteAccount = ({ onHandleDelete }: DeleteAccountProps) => {
  return (
    <div className="p-10 bg-tertiary/8 rounded-lg flex flex-row justify-between items-center gap-2.5">
      <div className="flex flex-col gap-2.5">
        <div className="text-primary text-base leading-[22px] font-medium">
          Unhappy?
        </div>
        <div className="text-tiny leading-[130%] text-secondary/60 font-medium">
          We’ll be sad to see you leave, but if you want to permanently delete
          your account and all its data, here’s the place.
        </div>
      </div>
      <div className="flex flex-row items-center gap-2.5">
        <div className="text-sm leading-5 text-secondary/60">
          Want to delete your account?
        </div>
        <div
          className="text-sm leading-[18px] font-medium text-primary2 inline-flex cursor-pointer"
          onClick={onHandleDelete}
        >
          <Trash18Icon />
          Delete Account
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
