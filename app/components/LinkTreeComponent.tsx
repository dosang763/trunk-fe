import { useCallback, useContext, useEffect } from "react";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import linkTreeApi from "../services/query/endpoints/linkTree";
import Panel from "./commons/Panel";
import ShareIcon from "./icons/ShareIcon";
import LinkTreeChannelComponent from "./LinkTreeChannelComponent";

const LinkTreeComponent = () => {
  const { lang } = useContext(AppContext).state;
  const { theme } = useAppSelector((state) => state.accessibility);

  const { listGeneral, listSocialMedia } = useAppSelector((state) => state.linkTree);

  const dispatch = useAppDispatch();

  const [getListLinkTree, { isFetching }] = linkTreeApi.useLazyGetLinkTreeQuery();

  const handleClickShare = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/share-this-link",
        propsState: {
          linkUrl: window.location.href,
        },
      }),
    );
  }, [dispatch]);

  useEffect(() => {
    getListLinkTree({});
  }, [getListLinkTree]);

  return (
    <Panel className="!rounded-none lg:!rounded-2xl !p-0 w-full h-full lg:h-fit lg:min-h-[85vh] lg:max-w-[1200px] bg-white lg:jusity-start lg:mb-[20px] lg:mx-[120px] lg:!mt-[20px]">
      {isFetching ? (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      ) : (
        <div className="py-[25px] px-[20px] lg:py-[50px] xl:px-[200px] flex flex-col lg:px-[5vw] gap-[30px]">
          <div className="flex justify-between">
            <div className="text-[20px] leading-[25px] font-semibold dark:text-white">
              {lang["common/link-tree"]}
            </div>
            <div onClick={handleClickShare}>
              <ShareIcon className="w-[24px] h-[24px] fill-icon dark:fill-icon-dark" />
            </div>
          </div>
          {listGeneral.length !== 0 && (
            <div>
              <div className="w-fit text-[16px] leading-[16px] mb-[15px] dark:text-white">
                {lang["link-tree/general-info"]}
              </div>
              <div className="flex flex-col gap-[10px]">
                {listGeneral.map((ele) => (
                  <LinkTreeChannelComponent key={ele.id} channel={ele} />
                ))}
              </div>
            </div>
          )}
          {listSocialMedia.length !== 0 && (
            <div>
              <div className="w-fit text-[16px] leading-[16px] mb-[15px] dark:text-white">
                {lang["link-tree/social-media"]}
              </div>
              <div className="flex flex-col lg:flex-row lg:flex-wrap gap-[10px]">
                {listSocialMedia.map((ele) => (
                  <LinkTreeChannelComponent key={ele.id} channel={ele} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {/* {!isFetching && (
                <div
                    style={{
                        backgroundImage: `url(${
                            process.env.NEXT_PUBLIC_CLOUDFRONT_URL
                        }/images/link-tree-footer${theme === "dark" ? "-white" : ""}.svg)`,
                    }}
                    className="hidden xl:block w-[1200px] h-[400px]"
                ></div>
            )} */}
    </Panel>
  );
};

export default LinkTreeComponent;
