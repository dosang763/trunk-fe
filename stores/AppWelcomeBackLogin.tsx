"use client";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useEffect, useState } from "react";

const AppWelcomeBackLogin = () => {
  const { openModal } = useModal();
  const { loginInfo } = useAuth();
  const [isShow] = useState(loginInfo?.showSignBackInModal || false);
  useEffect(() => {
    if (isShow) {
      openModal({
        type: "popup/welcome-back-login",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <></>;
};

export default AppWelcomeBackLogin;
