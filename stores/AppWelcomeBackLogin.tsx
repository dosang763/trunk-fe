"use client";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useEffect, useState } from "react";

const AppWelcomeBackLogin = () => {
  const { queue, openModal } = useModal();
  const { loginInfo } = useAuth();
  const [isShow] = useState(loginInfo.showSignBackInModal);
  useEffect(() => {
    if (isShow && queue.length === 0) {
      openModal({
        type: "popup/welcome-back-login",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openModal, isShow]);

  return <></>;
};

export default AppWelcomeBackLogin;
