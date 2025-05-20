import React, { useCallback, useEffect } from "react";
import ArrowUpIcon from "./icons/ArrowUpIcon";
import Accordion from "./Accordion";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import resourceApi from "../services/query/endpoints/resource";
import { customerServiceAction } from "../features/profile/customerServiceSlice";
import classNames from "classnames";
import { TDataTermOfService } from "../classes/Resource";

export type FAQItem = {
  question: string;
  answer: string;
  open: boolean;
};

function CustomerServiceFAQ() {
  const { dataResource, categoryList, tabActiveFAQ } = useAppSelector(
    (state) => state.customerService,
  );
  const [getResource] = resourceApi.useLazyGetResourceQuery();
  const [getCount] = resourceApi.useLazyGetCountQuery();
  const dispatch = useAppDispatch();

  const handleGetCount = useCallback(
    (item: TDataTermOfService) => {
      getCount(item.id);
    },
    [getCount],
  );

  const handleClickTabs = useCallback(
    (tab: string) => {
      if (!tab || tab === tabActiveFAQ) return;
      dispatch(customerServiceAction.setActiveTabFAQ(tab));
      dispatch(
        customerServiceAction.handleResetState({
          ...dataResource,
          data: [],
        }),
      );
    },
    [dispatch, dataResource, tabActiveFAQ],
  );

  useEffect(() => {
    if (!tabActiveFAQ) return;
    getResource({ type: "faq", customerServiceCategoryId: Number(tabActiveFAQ) });
  }, [getResource, categoryList, tabActiveFAQ]);

  useEffect(() => {
    if (!categoryList.length) return;
    dispatch(customerServiceAction.setActiveTabFAQ(String(categoryList[0].id)));
  }, [categoryList, dispatch]);

  return (
    <div
      className="lg:px-[30px] px-[20px] pt-[25px] lg:pb-[44px] pb-[25px] dark:bg-[#232323] 
                        bg-[#FFFFFF] rounded-[10px] 
                        relative"
    >
      <p
        className="font-semibold dark:text-white text-[20px] 
                            border-b leading-[30px] pb-[10px] 
                            dark:border-b-[#393939] border-b-[#E6E6E6]"
      >
        FAQ
      </p>

      <div className="py-[24px] border-b-[2px] dark:border-b-[#919191] border-b-[#000000] flex flex-wrap gap-[10px] uppercase">
        {categoryList.map((category) => {
          return (
            <div
              key={category.title}
              className={classNames(
                "px-[18px] py-[10px] dark:bg-[#4E5156] cursor-pointer bg-[#F1F1F1] rounded-[8px] dark:text-[#898989] text-[#787878] font-bold text-[12px] leading-[16px]",
                {
                  "!bg-[#00A0F2] !text-[#ffffff]": tabActiveFAQ === String(category.id),
                },
              )}
              onClick={() => handleClickTabs(String(category.id))}
            >
              {category.title}
            </div>
          );
        })}
      </div>

      <div className="faqs">
        {dataResource.data.map((faq, index) => {
          return (
            <Accordion
              key={index}
              title={faq.title}
              isButtonUpdate={false}
              isShowDate={false}
              isShowStatus={false}
              itemDetail={faq}
              handleClickRowAccordion={handleGetCount}
              rightNode={<ArrowUpIcon className="w-[16px] h-[9px] fill-dark dark:fill-white" />}
            >
              <div
                className="faq-answer py-[20px] px-[16px] 
                                            dark:bg-[#393939] bg-[#000000]/[5%] 
                                            font-normal text-[16px] 
                                            dark:text-[#ffffff] text-[#000000]
                                            ck-content
                                            "
                dangerouslySetInnerHTML={{ __html: faq.content }}
              />
            </Accordion>
          );
        })}
      </div>
    </div>
  );
}

export default CustomerServiceFAQ;
