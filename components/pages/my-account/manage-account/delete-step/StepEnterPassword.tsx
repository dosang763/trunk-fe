import AppInput from "@/components/base/AppInput";
import AppButton from "@/components/base/AppButton";

interface StepEnterPasswordProps {
  onHandleSubmit?: () => void;
}
const StepEnterPassword = ({ onHandleSubmit }: StepEnterPasswordProps) => {
  return (
    <div className="flex flex-col md:flex-row items-start gap-2.5 flex-1">
      <div className="text-base font-medium w-[200px]">Current Password</div>
      <div className="max-w-[400px] w-full">
        <AppInput
          classNameRoot="w-full"
          variant="outlined"
          placeholder="Current Password"
        />
        <AppButton
          className="w-full mt-2.5"
          type="submit"
          onClick={onHandleSubmit}
        >
          Update Password
        </AppButton>
      </div>
    </div>
  );
};

export default StepEnterPassword;
