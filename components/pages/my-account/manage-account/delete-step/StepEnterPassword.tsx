import AppInput from "@/components/base/AppInput";
import AppButtonLoading from "@/components/base/AppButton/AppButtonLoading";
import { useState } from "react";
import { AuthService } from "@/stores/auth/AuthService";
import { toastError } from "@/components/base/Toast";

interface StepEnterPasswordProps {
  onHandleSubmit?: (password: string) => void;
}
const StepEnterPassword = ({ onHandleSubmit }: StepEnterPasswordProps) => {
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
        toastError(response.data.data.message);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toastError(error.response?.data?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-start gap-2.5 flex-1">
      <div className="text-base font-medium w-[200px]">Current Password</div>
      <div className="max-w-[400px] w-full">
        <AppInput
          classNameRoot="w-full"
          variant="outlined"
          placeholder="Current Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
        <AppButtonLoading
          className="w-full mt-2.5"
          type="submit"
          onClick={handleSubmit}
          disabled={!password.trim() || isLoading}
          loading={isLoading}
        >
          Continue
        </AppButtonLoading>
      </div>
    </div>
  );
};

export default StepEnterPassword;
