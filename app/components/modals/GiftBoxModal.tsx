import classNames from "classnames";
import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import AppContext from "../../contexts/AppContext";
import { useAppSelector } from "../../hooks/common";
import giftBoxApi from "../../services/query/endpoints/giftBox";
import Modal from "../bases/Modal";
import GiftBoxItem from "../GiftBoxItem";

export interface IGiftBoxModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

export default function GiftBoxModal({ container }: IGiftBoxModalProps): React.ReactElement {
  const [getGiftBoxList] = giftBoxApi.useLazyGetGiftBoxListQuery();

  const listRef = useRef<HTMLDivElement>(null);
  const { collectionList } = useAppSelector((state) => state.collection);
  const { timeStampAction } = useAppSelector((state) => state.nft);

  const { lang } = useContext(AppContext).state;

  const listGiftBox = useMemo(() => {
    return collectionList.filter((ele) => ele.giftBox);
  }, [collectionList]);

  const renderGiftBoxItem = useCallback(() => {
    return [...listGiftBox].map((item, index) => {
      return (
        <GiftBoxItem
          key={index}
          inGiftBoxModal={true}
          className="max-w-[300px] mx-auto mb-[15px]"
          giftBoxData={item.giftBox}
        />
      );
    });
  }, [listGiftBox]);

  useEffect(() => {
    getGiftBoxList(undefined);
  }, [getGiftBoxList, timeStampAction]);

  return (
    <Modal
      container={container}
      className="mx-[15px] md:pb-6 flex flex-col items-center md:mx-6 md:!overflow-visible w-full lg:w-[70vw] xl:w-fit"
    >
      <div
        className={classNames(
          "w-full xl:min-w-[989px] lg:py-[26px] pb-[50px] relative h-[72vh] md:h-auto"
        )}
      >
        <div className="text-h4 pt-[21px] md:pt-0 font-semibold text-center dark:text-white mb-7">
          {lang["modal/gift-box-title"]}
        </div>
        <div
          ref={listRef}
          className="grid grid-cols-1 justify-center md:grid-cols-2 xl:grid-cols-3 gap-4 h-[57vh] lg:h-[65vh] lg:max-h-[360px] items-start overflow-y-scroll scrollbar-thin scrollbar-thin-rounded dark:scrollbar-thin-rounded-dark overscroll-contain"
        >
          {renderGiftBoxItem()}
        </div>
      </div>
    </Modal>
  );
}
