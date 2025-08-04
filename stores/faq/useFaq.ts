import { useCallback, useState } from "react";
import { FaqService } from "./FaqService";
import {
  ICategory,
  IFaq,
  TFaqDetailParams,
  TFaqParams,
} from "./FaqService.type";
import { IMetaPage } from "@/services/type";

const useFaq = () => {
  const [faqFilter, setFaqFilter] = useState<TFaqParams>({
    categoryId: -1,
    page: 1,
    limit: 10,
  });
  const [faqMeta, setFaqMeta] = useState<
    Pick<IMetaPage, "total" | "totalPages">
  >({
    total: 0,
    totalPages: 0,
  });
  const [faqList, setFaqList] = useState<IFaq[]>([]);
  const [categoryList, setCategoryList] = useState<ICategory[]>([]);
  const isHasFaqList = faqList.length > 0;

  const fetchCategoryList = useCallback(async () => {
    try {
      const res = await FaqService.getSupportCategoryList();
      setCategoryList(res.data.data.data);
      setFaqFilter((prev) => ({
        ...prev,
        categoryId: res.data.data.data[0].id,
      }));
    } catch (err) {
      console.log(err);
    }
    return FaqService.getSupportCategoryList();
  }, []);
  const fetchFaqList = useCallback(
    async (params?: Partial<TFaqParams>) => {
      try {
        const res = await FaqService.getFaqList({ ...faqFilter, ...params });
        const { data, pagination } = res.data.data;
        setFaqMeta({
          total: pagination.total,
          totalPages: pagination.totalPages,
        });
        setFaqList(data);
      } catch (err) {
        console.log(err);
      }
    },
    [faqFilter]
  );
  const fetchFaqDetail = useCallback(async (params: TFaqDetailParams) => {
    try {
      await FaqService.getFaqDetail(params);
    } catch (err) {
      console.log(err);
    }
  }, []);

  return {
    categoryList,
    faqList,
    faqMeta,
    faqFilter,
    isHasFaqList,
    setCategoryList,
    setFaqFilter,
    fetchCategoryList,
    fetchFaqList,
    fetchFaqDetail,
  };
};

export default useFaq;
