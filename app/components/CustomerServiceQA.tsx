import classNames from "classnames";
import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useMemo } from "react";
import { ItemQA } from "../classes/Resource";
import { customerServiceAction } from "../features/profile/customerServiceSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import resourceApi from "../services/query/endpoints/resource";
import Accordion from "./Accordion";
import CustomerServiceQAForm from "./CustomerServiceQAForm";
import ReplyQAIcon from "./icons/ReplyQAIcon";
import NewIcon from "./icons/NewIcon";

type TabItem = {
  id: number;
  label: string;
  value: "submit" | "previous";
};

function CustomerServiceQA() {
  const router = useRouter();
  const {
    tabActiveQA,
    dataQA: { data },
  } = useAppSelector((state) => state.customerService);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const dispatch = useAppDispatch();
  const [getCheckAnswer] = resourceApi.useLazyGetCheckAnswerQuery();
  const [getQA] = resourceApi.useLazyGetQAQuery();
  const { qaId } = router.query;

  const listTabs: TabItem[] = [
    { id: 1, label: "submit a request", value: "submit" },
    { id: 2, label: "my previous queries", value: "previous" },
  ];

  const renderStatus = useCallback((status: string) => {
    return status === "pending" || status === "processing" || status === "automated_reply"
      ? "Waiting"
      : "Completion";
  }, []);

  const handleGetCheckAnswer = useCallback(
    async (item: ItemQA) => {
      if (
        item.res.length !== 0 &&
        (item.responseCheckTime === null ||
          moment(item.responseCheckTime) <=
            moment(item.res[item.res.length - 1].responseCompletedTime))
      ) {
        await getCheckAnswer(item.id);
        await getQA({ limit: undefined, page: undefined });
      }
    },
    [getCheckAnswer, getQA],
  );

  const isCheckAnswer = useMemo(() => {
    const qaNotChecked = data.find(
      (item) =>
        (item.responseCheckTime === null ||
          moment(item.responseCheckTime) <=
            moment(item.res[item.res.length - 1]?.responseCompletedTime)) &&
        item.res.length,
    );
    if (qaNotChecked) return true;
    else return false;
  }, [data]);

  return (
    <div
      className={classNames(
        "lg:px-[30px] px-[20px] pt-[25px] lg:pb-[44px]",
        "pb-[25px] dark:bg-[#232323] bg-[#FFFFFF] rounded-[10px]",
        "relative h-auto",
      )}
    >
      <>
        <p
          className="font-semibold dark:text-white text-[20px] 
                                    border-b leading-[30px] pb-[10px] 
                                    dark:border-b-[#393939] border-b-[#E6E6E6]"
        >
          1:1 Q&A
        </p>

        <div
          className="lg:py-[24px] py-[19px] border-b-[2px] 
                                    dark:border-b-[#919191] 
                                    border-b-[#000000] flex gap-[10px] uppercase"
        >
          {listTabs.map((tab) => {
            return (
              <div
                key={tab.label}
                className={classNames(
                  "lg:px-[18px] lg:py-[10px] px-[10px] py-[6px] relative",
                  "dark:bg-[#4E5156] bg-[#F1F1F1] text-center rounded-[8px]",
                  "dark:text-[#898989] text-[#787878] font-bold text-[12px] leading-[16px] cursor-pointer",
                  {
                    "!bg-[#00A0F2] !text-[#FFFFFF]": tabActiveQA === tab.value,
                  },
                )}
                onClick={() => dispatch(customerServiceAction.setActiveTabQA(tab.value))}
              >
                {tab.label}
                {tab.value === "previous" && isCheckAnswer && (
                  <div className="absolute top-0 right-0 -mt-2 -mr-2">
                    <NewIcon />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {tabActiveQA === "previous" && (
          <div className="qanda">
            {data.map((qa, index) => {
              return (
                <Accordion
                  key={index}
                  idNode="qanda"
                  title={qa.title}
                  itemDetail={qa}
                  isButtonUpdate={false}
                  isRolling={false}
                  handleClickRowAccordion={handleGetCheckAnswer}
                  rightNode={
                    <span
                      className={classNames(
                        "font-semibold text-[16px] leading-[22px] text-[#00A0F2] lg:block",
                        {
                          "!text-[#D72E33]":
                            qa.res.length &&
                            (qa.res[0].status === "complete" ||
                              qa.res[0].status === "complete_add"),
                        },
                      )}
                    >
                      {renderStatus((qa?.res?.length && qa.res[0].status) || "processing")}
                    </span>
                  }
                  expand={qaId ? qa.id === Number(qaId) : false}
                >
                  <div className="flex flex-col lg:grid lg:grid-cols-[1fr_20fr] bg-[#000000]/[5%] dark:bg-[#FFFFFF]/[5%] px-[16px] py-[24px] gap-y-3">
                    <div className="relative mb-2 lg:mb-0 lg:self-center rounded-[50%] bg-black/60 dark:bg-white/60 text-white dark:text-white/90 font-bold flex items-center justify-center w-[40px] h-[40px]">
                      {userProfile && <p>{userProfile.email.slice(0, 1).toUpperCase()}</p>}
                      {qa.res.length !== 0 &&
                        (qa.responseCheckTime === null ||
                          moment(qa.responseCheckTime) <=
                            moment(qa.res[qa.res.length - 1]?.responseCompletedTime)) && (
                          <div className="absolute top-0 right-0 -mt-1 -mr-3">
                            <NewIcon />
                          </div>
                        )}
                    </div>
                    <div className="w-full">
                      <div
                        className="text-[#000000] dark:text-[#ffffff] font-bold text-[16px] ck-content flex items-center"
                        dangerouslySetInnerHTML={{
                          __html: qa.description,
                        }}
                      />
                      <div className="font-normal text-[#000000]/[50%] dark:text-[#FFFFFF]/[50%] text-[12px] pt-[4px]">
                        {qa.createdAt && moment(qa.createdAt).format("MMMM DD, YYYY, HH:mm")}
                      </div>
                    </div>
                    <div />
                    <div className="flex gap-2">
                      {qa.files?.length > 0 &&
                        qa.files.map((image: string, index) => (
                          <Image
                            key={`imageDemo-${index}`}
                            src={image}
                            width={150}
                            height={150}
                            alt="images-question"
                          />
                        ))}
                    </div>
                  </div>
                  {qa.res.map((item, index) => {
                    return (
                      <div
                        className={classNames(
                          "flex flex-col lg:grid lg:grid-cols-[1fr_20fr] dark:bg-[#393939] bg-[#00A0F2]/[5%] py-[24px] px-[16px]",
                          {
                            "border-t border-dashed dark:border-white/20": index !== 0,
                          },
                        )}
                        key={`qa-${index}`}
                      >
                        <div>
                          {index === 0 ? (
                            <div className="mb-2 lg:mb-0 lg:self-center rounded-[50%] bg-[#00A0F2] text-white dark:text-white/90 font-bold flex items-center justify-center w-[40px] h-[40px]">
                              {item.admin && item.admin.username.slice(0, 1).toUpperCase()}
                            </div>
                          ) : (
                            <div className="bg-none w-[40px] h-[40px] -ml-1 -mt-2">
                              <ReplyQAIcon />
                            </div>
                          )}
                        </div>
                        <div className="qa-answer font-normal text-[16px] dark:text-[#ffffff] text-[#000000]">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: item.response || "",
                            }}
                            className="ck-content"
                          />
                          {/* <div className="mb-2">{item.response}</div> */}
                          <div className="flex gap-2">
                            {item.files.length > 0 &&
                              item.files.map((image: string, index) => (
                                <Image
                                  key={`imageRes-${index}`}
                                  src={image}
                                  width={150}
                                  height={150}
                                  alt="images-answer-question"
                                />
                              ))}
                          </div>
                          <div className="font-normal text-[#000000]/[50%] dark:text-[#FFFFFF]/[50%] text-[12px] pt-[4px]">
                            {item.updatedAt &&
                              moment(item.updatedAt).format("MMMM DD, YYYY, HH:mm")}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </Accordion>
              );
            })}
          </div>
        )}

        {tabActiveQA === "submit" && <CustomerServiceQAForm />}
      </>
    </div>
  );
}

export default CustomerServiceQA;
