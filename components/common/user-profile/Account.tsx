"use client";

import SmileyHappyIcon from "@/public/icons/smiley-happy.svg";
import GoogleIcon from "@/public/icons/google.svg";

import AppButton from "@/components/base/AppButton";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { Link } from "@/i18n/routing";
import useAccessibility from "@/hooks/useAccessibility";

const Account = () => {
  const dispatch = useAppDispatch();
  const { isAuth, user } = useAppSelector((state) => state.auth);
  const { setIsExpandQuickPanel } = useAccessibility();
  const handleOpenLoginModal = () => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    setIsExpandQuickPanel();
  };

  return (
    <div className="flex flex-row items-center gap-3">
      <div className="border border-secondary/30 rounded-[10px] p-2.5">
        {isAuth ? <GoogleIcon /> : <SmileyHappyIcon />}
      </div>
      {isAuth ? (
        <div className="flex flex-col">
          <Link
            href="/my-account"
            passHref
            onClick={() => setIsExpandQuickPanel()}
          >
            <div className="text-sm font-bold text-primary2 dark:text-white">
              {user?.email}
            </div>
          </Link>
          <div className="text-secondary/60 text-sm leading-[130%] font-medium dark:text-neutral-gray8/60">
            Google account
          </div>
        </div>
      ) : (
        <div className="flex flex-col">
          <div className="text-sm font-bold text-primary2 dark:text-white">
            No Account
          </div>
          <div className="text-secondary/60 text-sm leading-[130%] font-medium dark:text-neutral-gray8/60">
            Sign in to unlock more features
          </div>
        </div>
      )}
      {isAuth ? null : (
        <AppButton
          variant="outlined"
          color="tertiary"
          size="s"
          className="rounded-[10px]"
          onClick={handleOpenLoginModal}
        >
          Login
        </AppButton>
      )}
    </div>
  );
};

export default Account;
