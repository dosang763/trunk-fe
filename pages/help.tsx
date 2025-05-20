import { useRouter } from "next/router";
import { useEffect } from "react";
import DefaultLayout from "../app/components/layouts/DefaultLayout";
import MyCostumerService from "../app/components/MyCostumerService";
import { MENU_CODE } from "../app/constants/route";
import { useAppSelector } from "../app/hooks/common";
import resourceApi from "../app/services/query/endpoints/resource";

function Help() {
  const [getCategoryList] = resourceApi.useLazyGetCustomerServiceCategoriesIdQuery();
  const [getQA] = resourceApi.useLazyGetQAQuery();
  const { tabActiveQA } = useAppSelector((state) => state.customerService);

  const router = useRouter();
  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find((item: any) => item.code === MENU_CODE.HELP && item.status);
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  useEffect(() => {
    getCategoryList(undefined);
    getQA({ limit: undefined, page: undefined });
  }, [getCategoryList, getQA]);

  useEffect(() => {
    tabActiveQA === "previous" && getQA({ limit: undefined, page: undefined });
  }, [getQA, tabActiveQA]);

  return (
    <DefaultLayout title="Help" description="Help" bHeaderAlwaysOnTop>
      <div className="p-0 lg:py-6 px-0 lg:px-12 h-full box-border">
        <div className="px-6 pb-6 lg:px-12 lg:h-full">
          <MyCostumerService className="pt-4 lg:pt-6 lg:px-12" />
        </div>
      </div>
    </DefaultLayout>
  );
}

export default Help;
