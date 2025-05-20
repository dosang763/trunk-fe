import { useRouter } from "next/router";
import DefaultLayout from "../app/components/layouts/DefaultLayout";
import LinkTreeComponent from "../app/components/LinkTreeComponent";
import { useAppSelector } from "../app/hooks/common";
import { MENU_CODE } from "../app/constants/route";
import { useEffect } from "react";

const LinkTree = () => {
  const router = useRouter();
  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find(
        (item: any) => item.code === MENU_CODE.LINK_TREE && item.status,
      );
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  return (
    <DefaultLayout title="Link Tree" description="Link Tree" bHeaderAlwaysOnTop>
      <div className="w-full text-center dark:text-[#d72e33] h-full flex items-center justify-center">
        <LinkTreeComponent />
      </div>
    </DefaultLayout>
  );
};

export default LinkTree;
