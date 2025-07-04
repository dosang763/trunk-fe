import AppInput from "@/components/base/AppInput";

const AccountInfo = () => {
  return (
    <div className="bg-white flex flex-row items-center gap-[60px] p-10 rounded-lg">
      <div className="max-w-[200px] text-huge leading-[26px] font-bold text-primary2">
        Connected Account
      </div>
      <div className="flex flex-row items-center gap-2.5 flex-1">
        <div className="text-base font-medium w-[200px]">Google</div>
        <AppInput
          disabled
          value="dunk992@gmail.com"
          classNameRoot="max-w-[400px] w-full"
        />
      </div>
    </div>
  );
};

export default AccountInfo;
