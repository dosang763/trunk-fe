import { NextPage } from "next";
import { useRouter } from "next/router";
import DefaultLayout from "../../app/components/layouts/DefaultLayout";
import MarketPlace from "../../app/components/MarketPlaceComponent";
import { MENU_CODE } from "../../app/constants/route";
import { useAppSelector } from "../../app/hooks/common";
import { useEffect } from "react";

const Marketplace: NextPage = () => {
  const { menuStatus } = useAppSelector((state) => state.menuStatus);
  const router = useRouter();

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find(
        (item: any) => item.code === MENU_CODE.MARKETPLACE && item.status,
      );
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  return (
    <DefaultLayout title="Marketplace" description="Market place" bHeaderAlwaysOnTop showSidebar>
      <MarketPlace />
    </DefaultLayout>
  );
};

export default Marketplace;
