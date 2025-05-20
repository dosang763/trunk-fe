import { AwaitBadgeResponse } from "@/app/classes/Badge";
import classNames from "classnames";
import Image from "next/image";
import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { nftActions } from "../../features/marketplace/nftSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { collectionActions } from "../../features/profile/collectionSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import badgeApi from "../../services/query/endpoints/badge";
import { removeEmptyProperties } from "../../utils/common";
import BadgeItem from "../BadgeItemCollection";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IMyBadgeModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

export default function MyBadgeModal({ container }: IMyBadgeModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  // const { idBadges } = propsState;
  const [getBadgeList, { isFetching: isFetchingBadge }] = badgeApi.useLazyGetBadgeCollectionQuery();
  const [handleUseBadge, responseUseBadge] = badgeApi.useUseBadgeMutation();

  const listRef = useRef<HTMLDivElement>(null);
  const { filters, totalPage, collectionList } = useAppSelector((state) => state.collection);

  const [isMobile] = useWindowResizeMobile(768);

  const { lang } = useContext(AppContext).state;

  const [indexCurrentBadge, setIndexCurrentBadge] = useState(-1);
  const listBadges = useMemo(() => {
    return collectionList.filter(
      (ele) =>
        ele.status === "disuse" &&
        ele.nft &&
        ele.nft.status !== "on_sale" &&
        ele.nft.status !== "claim"
    );
  }, [collectionList]);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(collectionActions.resetCollectionState());
  }, [dispatch]);

  const onClickedConfirmButtonHandler = useCallback(
    async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      const currentBadgeSelected = [...listBadges][indexCurrentBadge];
      if (!currentBadgeSelected?.id) return;
      event.preventDefault();
      const data = await handleUseBadge(currentBadgeSelected.id);

      dispatch(collectionActions.resetCollectionState());
      dispatch(
        collectionActions.setCollectionFilters({
          page: 1,
        })
      );
      dispatch(nftActions.setTimeStamp());

      if ((data as AwaitBadgeResponse)?.error?.data?.message) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "Something went wrong",
          })
        );
      }
    },
    [dispatch, handleUseBadge, indexCurrentBadge, listBadges]
  );

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    const refNode = ref.current;
    return refNode.scrollTop + refNode.clientHeight >= refNode.scrollHeight - 30;
  }, []);

  const handleClickBadge = useCallback((index: number) => {
    setIndexCurrentBadge(index);
  }, []);

  const renderBadgeItem = useCallback(() => {
    return [...listBadges].map((item, index) => {
      if (!item.badgesConfig) return;
      // return isMobile ? (
      return (
        <div
          className="max-w-[300px] mx-auto w-full"
          key={item.badgesConfig.id}
          onClick={() => handleClickBadge(index)}
        >
          <BadgeItem
            image={item?.badgesConfig?.imageUrl || ""}
            title={item.nft?.badges ? item.nft.badges.name : item?.badgesConfig?.name || ""}
            link={item?.nft?.id ? `${ROUTER.MY_BADGE}/${item.nft.id}?tab=my-collection` : ""}
            idItem={item.id}
            className="max-w-[300px]"
            nft={item.nft}
            badgesConfig={item.badgesConfig}
            status={item.status}
            priceAmount={item.amount}
            inClaimRequest={item.nft?.status === "claim"}
            isCheck={index === indexCurrentBadge}
            inMyBadgeModal={true}
          />
        </div>
      );
    });
  }, [indexCurrentBadge, listBadges, handleClickBadge]);

  useEffect(() => {
    const listNode = listRef.current;

    if (!listNode) return;

    const onScroll = (e: Event) => {
      e.stopPropagation();
      if (!filters.page || !totalPage) return;
      isBottom(listRef);
      if (isBottom(listRef) && filters.page < totalPage && !isFetchingBadge) {
        dispatch(collectionActions.setCollectionFilters({ page: filters.page + 1 }));
      }
    };
    listNode.addEventListener("scroll", onScroll);
    return () => listNode.removeEventListener("scroll", onScroll);
  }, [isBottom, dispatch, filters.page, totalPage, isFetchingBadge]);

  useEffect(() => {
    getBadgeList(
      removeEmptyProperties({
        limit: filters.limit,
        page: filters.page,
        keyword: filters.keyword,
      })
    );
  }, [getBadgeList, filters]);

  useEffect(() => {
    if (responseUseBadge.isSuccess && [...listBadges][indexCurrentBadge]) {
      dispatch(modalSliceActions.clearAll());
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `${[...listBadges][indexCurrentBadge].badgesConfig?.name} is being used`,
        })
      );
    }
  }, [responseUseBadge.isSuccess, dispatch, indexCurrentBadge, listBadges]);

  return (
    <Modal
      container={container}
      onCloseHandler={handleClosePopup}
      className="mx-[15px] md:pb-6 flex flex-col items-center md:mx-6 md:!overflow-visible w-full lg:w-[70vw] xl:w-fit"
    >
      <div
        className={classNames(
          "w-full xl:min-w-[989px] lg:py-[26px] pb-[50px] relative md:h-auto",
          isFetchingBadge && "min-h-[415px] min-w-[80vw] max-w-[1100px]"
        )}
      >
        <div className="text-h4 pt-[21px] md:pt-0 font-semibold text-center dark:text-white mb-7">
          {lang["modal/my-badges-title"]}
        </div>

        {isFetchingBadge ? (
          <div className="flex flex-col flex-grow justify-center items-center mt-6">
            <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500 absolute top-[50%]"></div>
          </div>
        ) : (
          <>
            {listBadges.length === 0 && (
              <div className="flex flex-col flex-grow justify-center items-center mt-5">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
                  alt=""
                  height="150px"
                  width="150px"
                />
                <div className="text-base text-black/30 mt-2 dark:text-[#898989]">
                  {lang["common/no-items"]}
                </div>
              </div>
            )}
          </>
        )}

        {/* {isMobile ? ( */}
        {listBadges.length > 0 && (
          <div
            ref={listRef}
            className="grid grid-cols-1 justify-center md:grid-cols-2 xl:grid-cols-3 gap-4 h-[57vh] lg:h-[65vh] lg:max-h-[415px] items-start overflow-y-scroll scrollbar-thin scrollbar-thin-rounded dark:scrollbar-thin-rounded-dark"
          >
            {renderBadgeItem()}
          </div>
        )}
      </div>
      {!isMobile ? (
        <div className="flex gap-[10px]">
          <Button
            className="contained-default w-[142px] h-10 text-base dark:outlined-white dark:text-gray-6"
            onClick={handleClosePopup}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            disabled={indexCurrentBadge === -1}
            className="contained-primary w-[142px] h-10 text-base"
            onClick={onClickedConfirmButtonHandler}
          >
            {lang["button/use"]}
          </Button>
        </div>
      ) : (
        <div className="flex gap-x-4 h-[80px] items-center md:pb-[50px] w-full absolute bottom-0 md:w-[80%] left-1/2 -translate-x-1/2 justify-center bg-transparent">
          <Button
            className="contained-default w-[142px] md:w-[122px] h-10 text-base dark:outlined-white dark:text-gray-6"
            onClick={handleClosePopup}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            disabled={indexCurrentBadge === -1}
            className="contained-primary w-[142px] md:w-[122px] h-10 text-base"
            onClick={onClickedConfirmButtonHandler}
          >
            {lang["button/use"]}
          </Button>
        </div>
      )}
    </Modal>
  );
}
