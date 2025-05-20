import { useEffect } from "react";
import { useAppSelector } from "../hooks/common";
import resourceApi from "../services/query/endpoints/resource";
import { useDispatch } from "react-redux";

const CustomerServicePrivacyPolice = () => {
  const {
    dataResource: { data },
  } = useAppSelector((state) => state.customerService);
  const [getResource] = resourceApi.useLazyGetResourceQuery();
  const dispatch = useDispatch();

  useEffect(() => {
    getResource({ type: "policy" });
  }, [getResource, dispatch]);

  return (
    <div
      className="px-[30px] pt-[25px] pb-[44px] 
                        dark:bg-[#232323] bg-[#FFFFFF] 
                        rounded-[10px] relative"
    >
      <p
        className="font-semibold dark:text-white text-[20px] 
                            border-b leading-[30px] pb-[10px] 
                            dark:border-b-[#393939] border-b-[#E6E6E6]"
      >
        Privacy Policy
      </p>

      {!!data.length && (
        <>
          <div>
            <p className="font-bold font-[16px] leading-[24px] dark:text-white opacity-80 pt-[20px] pb-[24px] lg:pb-[32px]">
              {data[0]?.title}
            </p>
            <div
              className="ck-content text-[#000000] font-normal text-[14px] dark:text-[#ffffff]"
              dangerouslySetInnerHTML={{
                __html: `${data[0]?.content}`,
              }}
            />
            {/* <p className="font-normal font-[16px] text-[#848484] pt-[24px] lg:pt-[32px]">
                            Last Updated: {moment(data[0]?.updatedAt).format("MMM DD, YYYY")}
                        </p> */}
          </div>
        </>
      )}
    </div>
  );
};

export default CustomerServicePrivacyPolice;
