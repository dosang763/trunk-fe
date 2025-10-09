"use client";

import AppAccordion from "@/components/base/AppAccordion";
import AppPagination from "@/components/common/AppPagination";
import CategoryTabs from "@/components/common/CategoryTabs";
import useFaq from "@/stores/faq/useFaq";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

export function HtmlContent({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

const FAQ = () => {
  const t = useTranslations("common");
  const {
    categoryList,
    faqList,
    faqFilter,
    faqMeta,
    isHasFaqList,
    setFaqFilter,
    fetchFaqList,
    fetchCategoryList,
    fetchFaqDetail,
  } = useFaq();
  useEffect(() => {
    fetchFaqList();
  }, [fetchFaqList]);
  useEffect(() => {
    fetchCategoryList();
  }, [fetchCategoryList]);

  console.log(faqList, "faqList");

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-[20px] sm:text-[28px] text-primary2 dark:text-primary2">
        {t("help.faq")}
      </h1>
      {categoryList.length ? (
        <CategoryTabs
          tabSelected={categoryList?.[0].id}
          listTab={categoryList.map((i) => ({ id: i.id, label: i.title }))}
          onTabChange={(tab) => {
            setFaqFilter((prev) => ({ ...prev, categoryId: tab, page: 1 }));
          }}
        />
      ) : null}
      <AppAccordion
        list={faqList.map((i) => ({
          id: i.id,
          title: i.title,
          content: <HtmlContent html={i.content} />,
        }))}
        onClickItem={(id, expanded) => {
          if (expanded) fetchFaqDetail({ id });
        }}
      />
      {/* {isHasFaqList && (
        <AppPagination
          count={faqMeta?.totalPages}
          defaultPage={faqFilter.page}
          onPageChange={(page) => setFaqFilter((prev) => ({ ...prev, page }))}
          className="justify-center"
        />
      )} */}
    </div>
  );
};

export default FAQ;
