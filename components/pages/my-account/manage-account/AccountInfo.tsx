import AppInput from "@/components/base/AppInput";
import SectionGrid from "../components/SectionGrid";

const AccountInfo = () => {
  const isSNS = false;
  return (
    <>
      <SectionGrid title="Connected Account">
        <div className="flex flex-row items-center gap-2.5 flex-1">
          <div className="text-base font-medium w-[200px]">Google</div>
          <AppInput
            disabled
            value="dunk992@gmail.com"
            classNameRoot="max-w-[400px] w-full"
          />
        </div>
      </SectionGrid>

      {!isSNS && (
        <SectionGrid title="Change Password">
          <div className="flex flex-col gap-2.5 flex-1">
            <div className="flex flex-row items-center gap-2.5">
              <div className="text-base text-primary2 font-medium w-[200px]">
                Current Password
              </div>
              <AppInput
                variant="outlined"
                placeholder="Current Password"
                classNameRoot="max-w-[400px] w-full"
              />
            </div>
            <div className="flex flex-row items-center gap-2.5">
              <div className="text-base text-primary2 font-medium w-[200px]">
                New Password
              </div>
              <AppInput
                variant="outlined"
                placeholder="New Password"
                classNameRoot="max-w-[400px] w-full"
              />
            </div>
            <div className="flex flex-row items-center gap-2.5">
              <div className="text-base text-primary2 font-medium w-[200px]">
                Confirm Password
              </div>
              <AppInput
                variant="outlined"
                placeholder="Confirm Password"
                classNameRoot="max-w-[400px] w-full"
              />
            </div>
          </div>
        </SectionGrid>
      )}
    </>
  );
};

export default AccountInfo;
