"use client";
import useModal from "@/hooks/useModal";
import { AuthService } from "@/stores/auth/AuthService";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const AppResetPassword = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("reset-password");
  const { openModal } = useModal();
  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        // 默认打开 modal
        openModal({
          type: "popup/reset-password",
          propsState: {
            token: "",
            email: "",
          },
        });
        return;
      }
      try {
        const response = await AuthService.checkTokenResetPassword(token);
        const email = response.data?.data?.email || "";
        openModal({
          type: "popup/reset-password",
          propsState: {
            token,
            email,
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
