import { NextPage } from "next";
import MyProfileComponent from "../../app/components/MyProfileComponent";
import DefaultLayout from "../../app/components/layouts/DefaultLayout";
import Protector from "../../app/components/layouts/Protector";
import { useAppSelector } from "../../app/hooks/common";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { MENU_CODE } from "../../app/constants/route";

const MyProfile: NextPage = () => {
  const { menuStatus } = useAppSelector((state) => state.menuStatus);
  const router = useRouter();

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find((item: any) => item.code === MENU_CODE.PROFILE && item.status);
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  return (
    <Protector>
      <DefaultLayout title="MyProfile" description="Read profile" bHeaderAlwaysOnTop>
        <div className="p-0 lg:py-[20px] px-0 lg:px-8 h-full box-border overflow-x-hidden lg:overflow-x-auto">
          <MyProfileComponent />
        </div>
      </DefaultLayout>
    </Protector>
  );
};

export default MyProfile;
