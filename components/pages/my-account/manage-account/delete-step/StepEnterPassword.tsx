import AppInput from "@/components/base/AppInput";
import AppButton from "@/components/base/AppButton";
import { useState } from "react";

interface StepEnterPasswordProps {
  onHandleSubmit?: (password: string) => void;
}
const StepEnterPassword = ({ onHandleSubmit }: StepEnterPasswordProps) => {
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (password.trim()) {
      onHandleSubmit?.(password);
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
        />
        <AppButton
          className="w-full mt-2.5"
          type="submit"
          onClick={handleSubmit}
          disabled={!password.trim()}
        >
          Delete Account
        </AppButton>
      </div>
    </div>
  );
};

export default StepEnterPassword;
