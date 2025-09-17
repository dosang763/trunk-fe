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

        // Check if response has data
        if (!res.data.data) {
          console.error("No data in response:", res.data);
          setFaqList([]);
          return;
        }

        const { data, pagination } = res.data.data;

        setFaqList(data || []);

        if (pagination) {
          setFaqMeta({
            total: pagination.total || 0,
            totalPages: pagination.totalPages || 0,
          });
        } else {
          console.warn("No pagination data in response, using defaults");
          setFaqMeta({
            total: data?.length || 0,
            totalPages: 1,
          });
        }
      } catch (err) {
        console.error("Error fetching FAQ list:", err);
        setFaqList([]);
        setFaqMeta({
          total: 0,
          totalPages: 0,
        });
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
