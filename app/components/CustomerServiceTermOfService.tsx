import { useEffect } from "react";
import resourceApi from "../services/query/endpoints/resource";
import { useAppSelector } from "../hooks/common";

const CustomerServiceTermOfService = () => {
  const {
    dataResource: { data },
  } = useAppSelector((state) => state.customerService);
  const [getResource] = resourceApi.useLazyGetResourceQuery();

  useEffect(() => {
    getResource({ type: "term" });
  }, [getResource]);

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
        Term of Service
      </p>

      {!!data.length && (
        <>
          <div>
            <p
              className="font-bold font-[16px] leading-[24px]
                                        dark:text-white opacity-80 pt-[20px] 
                                        pb-[24px] lg:pb-[32px]"
            >
              {data[0]?.title}
            </p>
            <div
              className="ck-content text-[#000000] font-normal text-[14px] dark:text-[#ffffff]"
              dangerouslySetInnerHTML={{
                __html: `${data[0]?.content}`,
              }}
            />
            {/* <p className="font-normal font-[16px] dark:text-[#848484] text-[#7F7F7F] pt-[24px] lg:pt-[32px]">
                            Last Updated: {moment(data[0]?.updatedAt).format("MMM DD, YYYY")}
                        </p> */}
          </div>
        </>
      )}
    </div>
  );
};

export default CustomerServiceTermOfService;
