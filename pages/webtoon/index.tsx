import { NextPage } from "next";
import { useRouter } from "next/router";
import DefaultLayout from "../../app/components/layouts/DefaultLayout";
import ComicsComponent from "../../app/components/ComicsComponent";
import ComicDetailComponent from "../../app/components/ComicDetailComponent";
import { useAppSelector } from "../../app/hooks/common";
import { useEffect } from "react";
import { MENU_CODE } from "../../app/constants/route";

const EnjoyAndEarn: NextPage = () => {
  const { menuStatus } = useAppSelector((state) => state.menuStatus);
  const router = useRouter();
  const id = router.query.id;

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find((item: any) => item.code === MENU_CODE.WEBTOON && item.status);
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  return (
    <DefaultLayout title="Webtoon" description="Webtoon" bHeaderAlwaysOnTop showSidebar>
      {id ? <ComicDetailComponent /> : <ComicsComponent />}
    </DefaultLayout>
  );
};

export default EnjoyAndEarn;
