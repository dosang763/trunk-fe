"use client";
import useModal from "@/hooks/useModal";
import { AuthService } from "@/services/auth/AuthService";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const AppValidate = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("reset-password");
  const { openModal, queue } = useModal();
  console.log(queue);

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
      }
    };

    validateToken();
  }, [openModal, token]);

  return <></>;
};

export default AppValidate;
