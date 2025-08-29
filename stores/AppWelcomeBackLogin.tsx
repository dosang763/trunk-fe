"use client";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useEffect } from "react";

const AppWelcomeBackLogin = () => {
  const { openModal } = useModal();
  const { loginInfo } = useAuth();

  useEffect(() => {
    if (loginInfo?.showSignBackInModal) {
      openModal({
        type: "popup/welcome-back-login",
      });
    }
  }, [loginInfo?.showSignBackInModal, openModal]);

  return <></>;
};

export default AppWelcomeBackLogin;
