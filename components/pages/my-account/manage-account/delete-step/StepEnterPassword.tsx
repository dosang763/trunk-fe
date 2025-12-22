import AppInput from "@/components/base/AppInput";
import AppButtonLoading from "@/components/base/AppButton/AppButtonLoading";
import { useState } from "react";
import { AuthService } from "@/stores/auth/AuthService";
import { toastError } from "@/components/base/Toast";
import { useTranslations } from "next-intl";

interface StepEnterPasswordProps {
  onHandleSubmit?: (password: string) => void;
}
const StepEnterPassword = ({ onHandleSubmit }: StepEnterPasswordProps) => {
  const t = useTranslations("common");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!password.trim()) return;

    setIsLoading(true);
    try {
      const response = await AuthService.checkPassword({ password });

      if (response.data.data.isValid) {
        onHandleSubmit?.(password);
      } else {
        if (
          response.data.data.message ===
          "password must be longer than or equal to 6 characters"
        ) {
          toastError(t("manage-account.password-length-error"));
        } else {
          toastError(response.data.data.message);
        }
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const messageData = error.response?.data?.message;
      const message = Array.isArray(messageData) ? messageData[0] : messageData;

      if (message === "password must be longer than or equal to 6 characters") {
        toastError(t("manage-account.password-length-error"));
      } else {
        toastError(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-2.5 flex-1">
      <div className="text-base font-medium w-[200px] dark:text-white text-primary2 h-[48px] flex items-center">
        {t("manage-account.current-password")}
      </div>
      <div className="max-w-[400px] w-full">
        <AppInput
          classNameRoot="w-full"
          classNameInput="h-[48px]"
          variant="outlined"
          placeholder={t("manage-account.current-password")}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          bgColor="bg-white dark:bg-primary2"
        />
        <AppButtonLoading
          className="w-full mt-2.5"
          type="submit"
          onClick={handleSubmit}
          disabled={!password.trim() || isLoading}
          loading={isLoading}
        >
          {t("manage-account.continue")}
        </AppButtonLoading>
      </div>
    </div>
  );
};

export default StepEnterPassword;
