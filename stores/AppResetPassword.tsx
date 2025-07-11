"use client";
import useModal from "@/hooks/useModal";
import { AuthService } from "@/services/auth/AuthService";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const AppResetPassword = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("reset-password");
  const { openModal } = useModal();
  useEffect(() => {
    const validateToken = async () => {
      if (!token) return;
      try {
        await AuthService.checkTokenResetPassword(token);
        openModal({
          type: "popup/reset-password",
          propsState: {
            token,
          },
        });
      } catch (e) {
        console.log(e);
        openModal({
          type: "popup/expired-reset-password",
        });
      } finally {
        //clear token in url
        const newUrl = window.location.pathname;
        router.replace(newUrl);
      }
    };

    validateToken();
  }, [openModal, router, token]);

  return <></>;
};

export default AppResetPassword;
