import { NextPage } from "next";
import { useRouter } from "next/router";
import DefaultLayout from "../app/components/layouts/DefaultLayout";
import EventsComponent from "../app/components/EventsComponent";
import EventDetailComponent from "../app/components/EventDetailComponent";
import { useAuthentication } from "../app/hooks/authentication";
import { useAppSelector } from "../app/hooks/common";
import { useEffect } from "react";
import { MENU_CODE } from "../app/constants/route";

const Events: NextPage = () => {
  const router = useRouter();
  const id = router.query.id;
  const bAuthenticated = useAuthentication(true);

  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find((item: any) => item.code === MENU_CODE.EVENTS && item.status);
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  return (
    <DefaultLayout title="Events" description="Events" bHeaderAlwaysOnTop showSidebar>
      {bAuthenticated && (id ? <EventDetailComponent /> : <EventsComponent />)}
    </DefaultLayout>
  );
};

export default Events;
